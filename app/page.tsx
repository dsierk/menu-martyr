import Link from "next/link";
import { client } from "@/lib/sanity/client";
import { allRecipeCardsQuery } from "@/lib/sanity/queries";
import { RecipeCard } from "@/components/RecipeCard";
import type { RecipeCard as RecipeCardType } from "@/types/recipe";

export const revalidate = 60;

export default async function HomePage() {
  const recipes = await client.fetch<RecipeCardType[]>(allRecipeCardsQuery);

  return (
    <main className="min-h-screen bg-brand-black">
      {/* Hero */}
      <section className="px-6 py-24 text-center border-b border-brand-border">
        <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-6">
          Menu Martyr
        </p>
        <h1 className="text-brand-white font-display text-5xl md:text-7xl leading-tight mb-6 max-w-4xl mx-auto">
          Not every recipe<br />is meant for you.
        </h1>
        <p className="text-brand-muted text-lg max-w-xl mx-auto">
          The hardest recipes imaginable. For the psychopath in the kitchen.
          Three-day brines, Michelin technique, show-stopping wins — or a devastating pizza order.
        </p>
        <div className="mt-8">
          <Link
            href="/recipes"
            className="inline-block border border-brand-red text-brand-red font-mono text-sm px-6 py-3 hover:bg-brand-red hover:text-white transition-colors"
          >
            Enter the Kitchen →
          </Link>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="px-6 py-16 max-w-7xl mx-auto">
        {recipes.length === 0 ? (
          <p className="text-brand-muted text-center py-24 font-mono">
            Recipes incoming. Brace yourself.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
