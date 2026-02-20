export const allRecipeCardsQuery = `
  *[_type == "recipe"] | order(painRating desc) {
    _id,
    title,
    slug,
    source,
    heroImage,
    painRating,
    timeCommitment
  }
`;

export const recipeBySlugQuery = `
  *[_type == "recipe" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    source,
    heroImage,
    description,
    painRating,
    timeCommitment,
    yield,
    skillPrerequisites,
    ingredientGroups,
    steps
  }
`;

export const allRecipeSlugsQuery = `
  *[_type == "recipe"] { "slug": slug.current }
`;
