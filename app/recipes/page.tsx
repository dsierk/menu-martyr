import { Suspense } from "react";
import { client } from "@/lib/sanity/client";
import { allRecipeCardsQuery } from "@/lib/sanity/queries";
import { RecipeCard } from "@/components/RecipeCard";
import { PainFilter } from "@/components/PainFilter";
import type { RecipeCard as RecipeCardType } from "@/types/recipe";

export const revalidate = 60;

interface Props {
  searchParams: Promise<{ pain?: string }>;
}

export default async function RecipesPage({ searchParams }: Props) {
  const params = await searchParams;
  const allRecipes = await client.fetch<RecipeCardType[]>(allRecipeCardsQuery);
  const parsed = params.pain ? Number(params.pain) : null;
  const painFilter =
    parsed !== null && Number.isInteger(parsed) && parsed >= 1 && parsed <= 5
      ? parsed
      : null;
  const recipes = painFilter
    ? allRecipes.filter((r) => r.painRating === painFilter)
    : allRecipes;

  return (
    <main className="min-h-screen bg-brand-black">
      <section className="px-6 py-16 border-b border-brand-border">
        <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-4">
          The Arsenal
        </p>
        <h1 className="text-brand-white font-display text-4xl mb-8">
          Choose Your Suffering
        </h1>
        <Suspense>
          <PainFilter />
        </Suspense>
      </section>

      <section className="px-6 py-16 max-w-7xl mx-auto">
        {recipes.length === 0 ? (
          <p className="text-brand-muted text-center py-24 font-mono">
            Nothing at this pain level. Yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
