import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/lib/sanity/client";
import { recipeBySlugQuery, allRecipeSlugsQuery } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { PainBadge } from "@/components/PainBadge";
import { StepList } from "@/components/StepList";
import { getPainDescription } from "@/lib/pain-rating";
import type { Recipe } from "@/types/recipe";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(allRecipeSlugsQuery);
  return slugs.map((s) => ({ slug: s.slug }));
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await client.fetch<Recipe | null>(recipeBySlugQuery, { slug });
  if (!recipe) notFound();

  return (
    <main className="min-h-screen bg-brand-black">
      {/* Hero */}
      <section className="relative">
        {recipe.heroImage ? (
          <div className="aspect-[21/9] overflow-hidden">
            <Image
              src={urlFor(recipe.heroImage).width(1600).height(686).url()}
              alt=""
              width={1600}
              height={686}
              className="w-full h-full object-cover brightness-50"
              priority
            />
          </div>
        ) : (
          <div className="aspect-[21/9] bg-brand-surface" />
        )}
        <div className="absolute inset-0 flex flex-col justify-end px-8 pb-10 md:px-16">
          {recipe.painRating >= 1 && recipe.painRating <= 5 && (
            <PainBadge rating={recipe.painRating as 1 | 2 | 3 | 4 | 5} size="lg" />
          )}
          <h1 className="text-white font-display text-4xl md:text-6xl mt-4 mb-2 leading-tight">
            {recipe.title}
          </h1>
          <p className="text-zinc-400 text-sm font-mono">{recipe.source}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        {/* Meta */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-brand-border pb-12">
          <div>
            <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-1">Pain</p>
            <p className="text-brand-white font-mono text-sm">
              {recipe.painRating >= 1 && recipe.painRating <= 5
                ? getPainDescription(recipe.painRating as 1 | 2 | 3 | 4 | 5)
                : "Unknown"}
            </p>
          </div>
          <div>
            <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-1">Time</p>
            <p className="text-brand-white font-mono text-sm">{recipe.timeCommitment}</p>
          </div>
          {recipe.yield && (
            <div>
              <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-1">Yield</p>
              <p className="text-brand-white font-mono text-sm">{recipe.yield}</p>
            </div>
          )}
        </section>

        {/* Description */}
        <section>
          <p className="text-brand-body text-xl leading-relaxed">{recipe.description}</p>
        </section>

        {/* Skill Prerequisites */}
        {recipe.skillPrerequisites && recipe.skillPrerequisites.length > 0 && (
          <section>
            <h2 className="text-brand-white font-display text-2xl mb-6">Before You Begin</h2>
            <p className="text-brand-muted text-sm font-mono mb-4">
              If you don&apos;t know what these are, this recipe will find you out:
            </p>
            <ul className="space-y-2">
              {recipe.skillPrerequisites.map((skill) => (
                <li key={skill} className="flex items-center gap-3 text-brand-body font-mono text-sm">
                  <span className="text-brand-red">▸</span>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Ingredients */}
        {recipe.ingredientGroups && recipe.ingredientGroups.length > 0 && (
          <section>
            <h2 className="text-brand-white font-display text-2xl mb-8">What You&apos;ll Need</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {recipe.ingredientGroups.map((group) => (
                <div key={group._key}>
                  <h3 className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-3">
                    {group.groupName}
                  </h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-brand-body text-sm">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Steps */}
        {recipe.steps && recipe.steps.length > 0 && (
          <section>
            <h2 className="text-brand-white font-display text-2xl mb-8">The Work</h2>
            <StepList steps={recipe.steps} />

            {/* Final verdict */}
            <div className="mt-16 border-t border-brand-border pt-12 text-center">
              <p className="text-brand-white font-display text-2xl mb-4">
                You either crushed it or you&apos;re ordering pizza.
              </p>
              <p className="text-brand-muted font-mono text-sm">No in-between.</p>
            </div>
          </section>
        )}

        {/* Back link */}
        <div className="pt-8 border-t border-brand-border">
          <Link href="/recipes" className="text-brand-muted font-mono text-sm hover:text-brand-white transition-colors">
            ← Back to the Arsenal
          </Link>
        </div>
      </div>
    </main>
  );
}
