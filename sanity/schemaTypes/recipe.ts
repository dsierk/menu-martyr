import { defineType, defineField, defineArrayMember } from "sanity";

export const recipe = defineType({
  name: "recipe",
  title: "Recipe",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "source",
      title: "Source (cookbook or restaurant)",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "description",
      title: "Description (irreverent hook)",
      type: "text",
      rows: 3,
      validation: (R) => R.required(),
    }),
    defineField({
      name: "painRating",
      title: "Pain Rating",
      type: "number",
      options: {
        list: [
          { title: "1 — Warm-Up", value: 1 },
          { title: "2 — Committed", value: 2 },
          { title: "3 — Suffering", value: 3 },
          { title: "4 — Devout", value: 4 },
          { title: "5 — Martyrdom", value: 5 },
        ],
      },
      validation: (R) => R.required().min(1).max(5),
    }),
    defineField({
      name: "timeCommitment",
      title: "Time Commitment",
      type: "string",
      description: 'e.g. "3 days. You heard that right."',
      validation: (R) => R.required(),
    }),
    defineField({
      name: "yield",
      title: "Yield (servings)",
      type: "string",
    }),
    defineField({
      name: "skillPrerequisites",
      title: "Skill Prerequisites",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Techniques the cook must already know",
    }),
    defineField({
      name: "ingredientGroups",
      title: "Ingredient Groups",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          preview: { select: { title: "groupName" } },
          fields: [
            defineField({ name: "groupName", title: "Group Name", type: "string" }),
            defineField({
              name: "items",
              title: "Ingredients",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "steps",
      title: "Steps",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          preview: {
            select: { title: "instruction", subtitle: "calloutType" },
            prepare(selection) {
              const { title, subtitle } = selection as {
                title: string;
                subtitle: string;
              };
              return { title: title?.slice(0, 60), subtitle };
            },
          },
          fields: [
            defineField({
              name: "instruction",
              title: "Instruction",
              type: "text",
              rows: 3,
              validation: (R) => R.required(),
            }),
            defineField({
              name: "calloutType",
              title: "Callout Type",
              type: "string",
              options: {
                list: [
                  { title: "None", value: "none" },
                  { title: "🔥 Don't Blow It", value: "dont-blow-it" },
                  { title: "⏱️ Timing Matters", value: "timing-matters" },
                  { title: "💀 Point of No Return", value: "point-of-no-return" },
                ],
              },
              initialValue: "none",
            }),
            defineField({
              name: "calloutNote",
              title: "Callout Note (optional extra context)",
              type: "text",
              rows: 2,
            }),
          ],
        }),
      ],
    }),
  ],
});
