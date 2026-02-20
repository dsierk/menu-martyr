import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import { PainBadge } from "./PainBadge";
import type { RecipeCard as RecipeCardType } from "@/types/recipe";

export function RecipeCard({ recipe }: { recipe: RecipeCardType }) {
  return (
    <Link
      href={`/recipes/${recipe.slug.current}`}
      className="group block bg-brand-card border-r border-b border-brand-border hover:border-brand-red transition-colors duration-200"
    >
      {recipe.heroImage && (
        <div className="aspect-[4/3] overflow-hidden">
          <Image
            src={urlFor(recipe.heroImage).width(600).height(450).url()}
            alt=""
            width={600}
            height={450}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          {recipe.painRating >= 1 && recipe.painRating <= 5 && (
            <PainBadge rating={recipe.painRating as 1 | 2 | 3 | 4 | 5} />
          )}
          <span className="text-xs text-brand-muted font-mono">{recipe.timeCommitment}</span>
        </div>
        <h2 className="text-brand-white font-display text-lg leading-snug mb-1 group-hover:text-white transition-colors">
          {recipe.title}
        </h2>
        <p className="text-brand-muted text-sm">{recipe.source}</p>
      </div>
    </Link>
  );
}
