import type { SanityImageSource } from "@sanity/image-url";

export type CalloutType =
  | "none"
  | "dont-blow-it"
  | "timing-matters"
  | "point-of-no-return";

export interface RecipeStep {
  _key: string;
  instruction: string;
  calloutType: CalloutType;
  calloutNote?: string;
}

export interface IngredientGroup {
  _key: string;
  groupName: string;
  items: string[];
}

export interface Recipe {
  _id: string;
  title: string;
  slug: { current: string };
  source: string;
  heroImage?: SanityImageSource;
  description: string;
  painRating: 1 | 2 | 3 | 4 | 5;
  timeCommitment: string;
  yield?: string;
  skillPrerequisites?: string[];
  ingredientGroups?: IngredientGroup[];
  steps?: RecipeStep[];
}

export type RecipeCard = Pick<
  Recipe,
  "_id" | "title" | "slug" | "source" | "heroImage" | "painRating" | "timeCommitment"
>;
