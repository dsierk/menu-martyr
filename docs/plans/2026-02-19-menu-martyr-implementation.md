# Menu Martyr Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a dark, irreverent recipe web app for advanced home cooks featuring a "pain rating" system, step-level warning callouts, and a dramatic recipe experience.

**Architecture:** Next.js App Router with Sanity as a headless CMS for recipe management. Recipes are authored in the Sanity studio and fetched at build time (static generation) for fast performance. Tailwind CSS handles all styling with a custom dark design system.

**Tech Stack:** Next.js 14 (App Router), Sanity v3, Tailwind CSS, Vercel (hosting), Jest + React Testing Library (tests)

**Design doc:** `docs/plans/2026-02-19-menu-martyr-design.md`

---

## Task 1: Scaffold Next.js Project

**Files:**
- Create: `package.json` (auto-generated)
- Create: `tailwind.config.ts`
- Create: `app/layout.tsx`
- Create: `app/globals.css`

**Step 1: Initialize Next.js with Tailwind**

Run from inside the `menu-martyr` directory:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
```
Answer prompts: accept all defaults.

**Step 2: Verify it runs**

```bash
npm run dev
```
Expected: App loads at `http://localhost:3000` with default Next.js page.

**Step 3: Install Sanity dependencies**

```bash
npm install next-sanity @sanity/image-url
npm install --save-dev @sanity/types
```

**Step 4: Configure Tailwind with dark theme tokens**

Replace the contents of `tailwind.config.ts`:
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#0a0a0a",
          surface: "#141414",
          card: "#1c1c1c",
          border: "#2a2a2a",
          muted: "#666666",
          body: "#b0b0b0",
          white: "#f0f0f0",
          red: "#c0392b",
          "red-dark": "#922b21",
          amber: "#e67e22",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 5: Update `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: "Georgia", serif;
  --font-body: "Inter", sans-serif;
}

body {
  background-color: #0a0a0a;
  color: #b0b0b0;
}
```

**Step 6: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Next.js project with Tailwind dark theme"
```

---

## Task 2: Set Up Sanity Project

**Files:**
- Create: `sanity.config.ts`
- Create: `sanity.cli.ts`
- Create: `lib/sanity/client.ts`
- Create: `lib/sanity/image.ts`

**Step 1: Create a Sanity project**

Go to [sanity.io](https://sanity.io), create a free account, then create a new project named "menu-martyr". Note your **Project ID** and set the dataset to `production`.

**Step 2: Create `sanity.cli.ts`**

```typescript
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  },
});
```

**Step 3: Create `.env.local`**

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
```

Replace `your_project_id_here` with the ID from the Sanity dashboard.

**Step 4: Create `lib/sanity/client.ts`**

```typescript
import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION!,
  useCdn: true,
});
```

**Step 5: Create `lib/sanity/image.ts`**

```typescript
import imageUrlBuilder from "@sanity/image-url";
import { client } from "./client";

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}
```

**Step 6: Commit**

```bash
git add .
git commit -m "feat: configure Sanity client and environment"
```

---

## Task 3: Define Sanity Recipe Schema

**Files:**
- Create: `sanity/schemaTypes/recipe.ts`
- Create: `sanity/schemaTypes/index.ts`
- Create: `sanity.config.ts`

**Step 1: Create `sanity/schemaTypes/recipe.ts`**

```typescript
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
              type: "string",
            }),
          ],
        }),
      ],
    }),
  ],
});
```

**Step 2: Create `sanity/schemaTypes/index.ts`**

```typescript
import { recipe } from "./recipe";

export const schemaTypes = [recipe];
```

**Step 3: Create `sanity.config.ts`**

```typescript
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "menu-martyr",
  title: "Menu Martyr",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
```

**Step 4: Add Sanity Studio route**

Create `app/studio/[[...tool]]/page.tsx`:
```typescript
"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
```

**Step 5: Verify studio loads**

```bash
npm run dev
```
Navigate to `http://localhost:3000/studio` — Sanity Studio should appear with a "Recipe" document type.

**Step 6: Commit**

```bash
git add .
git commit -m "feat: define Sanity recipe schema with pain ratings and callouts"
```

---

## Task 4: GROQ Queries and TypeScript Types

**Files:**
- Create: `lib/sanity/queries.ts`
- Create: `types/recipe.ts`
- Create: `lib/pain-rating.ts`
- Create: `lib/pain-rating.test.ts`

**Step 1: Create `types/recipe.ts`**

```typescript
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
  heroImage?: any;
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
```

**Step 2: Create `lib/sanity/queries.ts`**

```typescript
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
```

**Step 3: Write failing test for pain rating utility**

Create `lib/pain-rating.test.ts`:
```typescript
import { getPainLabel, getPainDescription, getCalloutConfig } from "./pain-rating";

describe("getPainLabel", () => {
  it("returns correct label for each rating", () => {
    expect(getPainLabel(1)).toBe("Warm-Up");
    expect(getPainLabel(2)).toBe("Committed");
    expect(getPainLabel(3)).toBe("Suffering");
    expect(getPainLabel(4)).toBe("Devout");
    expect(getPainLabel(5)).toBe("Martyrdom");
  });
});

describe("getPainDescription", () => {
  it("returns description for rating 5", () => {
    expect(getPainDescription(5)).toBe("Only the worthy attempt this. Most fail.");
  });
});

describe("getCalloutConfig", () => {
  it("returns correct emoji and label for each callout type", () => {
    expect(getCalloutConfig("dont-blow-it").emoji).toBe("🔥");
    expect(getCalloutConfig("timing-matters").emoji).toBe("⏱️");
    expect(getCalloutConfig("point-of-no-return").emoji).toBe("💀");
  });

  it("returns null for none callout type", () => {
    expect(getCalloutConfig("none")).toBeNull();
  });
});
```

**Step 4: Run test to verify it fails**

```bash
npx jest lib/pain-rating.test.ts
```
Expected: FAIL — "Cannot find module './pain-rating'"

**Step 5: Create `lib/pain-rating.ts`**

```typescript
import type { CalloutType } from "@/types/recipe";

const PAIN_RATINGS = {
  1: { label: "Warm-Up", description: "You've done harder things at work" },
  2: { label: "Committed", description: "Your weekend is now spoken for" },
  3: { label: "Suffering", description: "Friends will ask what happened to you" },
  4: { label: "Devout", description: "This is your personality now" },
  5: { label: "Martyrdom", description: "Only the worthy attempt this. Most fail." },
} as const;

const CALLOUT_CONFIG = {
  "dont-blow-it": { emoji: "🔥", label: "Don't Blow It" },
  "timing-matters": { emoji: "⏱️", label: "Timing Matters" },
  "point-of-no-return": { emoji: "💀", label: "Point of No Return" },
} as const;

export function getPainLabel(rating: 1 | 2 | 3 | 4 | 5): string {
  return PAIN_RATINGS[rating].label;
}

export function getPainDescription(rating: 1 | 2 | 3 | 4 | 5): string {
  return PAIN_RATINGS[rating].description;
}

export function getCalloutConfig(
  type: CalloutType
): { emoji: string; label: string } | null {
  if (type === "none") return null;
  return CALLOUT_CONFIG[type];
}
```

**Step 6: Set up Jest config**

Install testing dependencies:
```bash
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom ts-jest
```

Create `jest.config.ts`:
```typescript
import type { Config } from "jest";

const config: Config = {
  testEnvironment: "node",
  transform: { "^.+\\.tsx?$": "ts-jest" },
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/$1" },
};

export default config;
```

**Step 7: Run test to verify it passes**

```bash
npx jest lib/pain-rating.test.ts
```
Expected: PASS — 4 tests passing

**Step 8: Commit**

```bash
git add .
git commit -m "feat: add GROQ queries, types, and pain-rating utility with tests"
```

---

## Task 5: Homepage

**Files:**
- Create: `app/page.tsx`
- Create: `components/RecipeCard.tsx`
- Create: `components/PainBadge.tsx`

**Step 1: Create `components/PainBadge.tsx`**

```typescript
import { getPainLabel } from "@/lib/pain-rating";

const BADGE_COLORS: Record<number, string> = {
  1: "bg-zinc-800 text-zinc-300",
  2: "bg-amber-950 text-amber-400",
  3: "bg-orange-950 text-orange-400",
  4: "bg-red-950 text-red-400",
  5: "bg-red-950 text-red-300 border border-red-800",
};

interface PainBadgeProps {
  rating: 1 | 2 | 3 | 4 | 5;
  size?: "sm" | "lg";
}

export function PainBadge({ rating, size = "sm" }: PainBadgeProps) {
  const color = BADGE_COLORS[rating];
  const textSize = size === "lg" ? "text-sm px-3 py-1.5" : "text-xs px-2 py-1";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded font-mono uppercase tracking-wider ${textSize} ${color}`}>
      <span>{"█".repeat(rating)}{"░".repeat(5 - rating)}</span>
      <span>{getPainLabel(rating)}</span>
    </span>
  );
}
```

**Step 2: Create `components/RecipeCard.tsx`**

```typescript
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/image";
import { PainBadge } from "./PainBadge";
import type { RecipeCard as RecipeCardType } from "@/types/recipe";

export function RecipeCard({ recipe }: { recipe: RecipeCardType }) {
  return (
    <Link
      href={`/recipes/${recipe.slug.current}`}
      className="group block bg-brand-card border border-brand-border hover:border-brand-red transition-colors duration-200"
    >
      {recipe.heroImage && (
        <div className="aspect-[4/3] overflow-hidden">
          <Image
            src={urlFor(recipe.heroImage).width(600).height(450).url()}
            alt={recipe.title}
            width={600}
            height={450}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <PainBadge rating={recipe.painRating} />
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
```

**Step 3: Create `app/page.tsx`**

```typescript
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
```

**Step 4: Update `app/layout.tsx`**

```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu Martyr",
  description: "The hardest recipes imaginable. Not for you.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-brand-black text-brand-body antialiased">{children}</body>
    </html>
  );
}
```

**Step 5: Verify homepage loads**

```bash
npm run dev
```
Navigate to `http://localhost:3000`. Should show the hero and empty recipe grid state.

**Step 6: Commit**

```bash
git add .
git commit -m "feat: add homepage with hero and recipe grid"
```

---

## Task 6: Recipe Browse Page with Pain Filter

**Files:**
- Create: `app/recipes/page.tsx`
- Create: `components/PainFilter.tsx`

**Step 1: Create `components/PainFilter.tsx`**

This is a client component for the filter UI:
```typescript
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { getPainLabel } from "@/lib/pain-rating";

const RATINGS = [1, 2, 3, 4, 5] as const;

export function PainFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("pain");

  function setFilter(rating: number | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (rating === null) {
      params.delete("pain");
    } else {
      params.set("pain", String(rating));
    }
    router.push(`/recipes?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <span className="text-brand-muted text-xs font-mono uppercase tracking-widest mr-2">
        Pain Level:
      </span>
      <button
        onClick={() => setFilter(null)}
        className={`text-xs font-mono px-3 py-1.5 border transition-colors ${
          !active
            ? "border-brand-white text-brand-white"
            : "border-brand-border text-brand-muted hover:border-brand-body"
        }`}
      >
        All
      </button>
      {RATINGS.map((r) => (
        <button
          key={r}
          onClick={() => setFilter(r)}
          className={`text-xs font-mono px-3 py-1.5 border transition-colors ${
            active === String(r)
              ? "border-brand-red text-brand-red"
              : "border-brand-border text-brand-muted hover:border-brand-body"
          }`}
        >
          {r} — {getPainLabel(r)}
        </button>
      ))}
    </div>
  );
}
```

**Step 2: Create `app/recipes/page.tsx`**

```typescript
import { Suspense } from "react";
import { client } from "@/lib/sanity/client";
import { allRecipeCardsQuery } from "@/lib/sanity/queries";
import { RecipeCard } from "@/components/RecipeCard";
import { PainFilter } from "@/components/PainFilter";
import type { RecipeCard as RecipeCardType } from "@/types/recipe";

export const revalidate = 60;

interface Props {
  searchParams: { pain?: string };
}

export default async function RecipesPage({ searchParams }: Props) {
  const allRecipes = await client.fetch<RecipeCardType[]>(allRecipeCardsQuery);
  const painFilter = searchParams.pain ? Number(searchParams.pain) : null;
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
```

**Step 3: Add nav link from homepage**

In `app/page.tsx`, add a link to `/recipes` in the hero section after the description paragraph:
```typescript
<div className="mt-8">
  <Link
    href="/recipes"
    className="inline-block border border-brand-red text-brand-red font-mono text-sm px-6 py-3 hover:bg-brand-red hover:text-white transition-colors"
  >
    Enter the Kitchen →
  </Link>
</div>
```

Add `import Link from "next/link";` at the top of `app/page.tsx`.

**Step 4: Verify filter works**

```bash
npm run dev
```
Navigate to `http://localhost:3000/recipes`. Filter buttons should appear. Clicking a pain level should filter the grid (with no recipes yet, all states show empty message).

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add recipe browse page with pain rating filter"
```

---

## Task 7: Individual Recipe Page

**Files:**
- Create: `app/recipes/[slug]/page.tsx`
- Create: `components/CalloutBlock.tsx`
- Create: `components/StepList.tsx`

**Step 1: Create `components/CalloutBlock.tsx`**

```typescript
import { getCalloutConfig } from "@/lib/pain-rating";
import type { CalloutType } from "@/types/recipe";

const CALLOUT_STYLES: Record<Exclude<CalloutType, "none">, string> = {
  "dont-blow-it": "bg-red-950 border-red-800 text-red-300",
  "timing-matters": "bg-amber-950 border-amber-800 text-amber-300",
  "point-of-no-return": "bg-zinc-900 border-zinc-600 text-zinc-300",
};

interface CalloutBlockProps {
  type: CalloutType;
  note?: string;
}

export function CalloutBlock({ type, note }: CalloutBlockProps) {
  if (type === "none") return null;
  const config = getCalloutConfig(type)!;
  const style = CALLOUT_STYLES[type];

  return (
    <div className={`mt-3 px-4 py-3 border-l-2 text-sm font-mono ${style}`}>
      <span className="mr-2">{config.emoji}</span>
      <span className="uppercase tracking-wider font-bold">{config.label}</span>
      {note && <span className="block mt-1 font-normal normal-case tracking-normal opacity-80">{note}</span>}
    </div>
  );
}
```

**Step 2: Create `components/StepList.tsx`**

```typescript
import { CalloutBlock } from "./CalloutBlock";
import type { RecipeStep } from "@/types/recipe";

export function StepList({ steps }: { steps: RecipeStep[] }) {
  return (
    <ol className="space-y-8">
      {steps.map((step, i) => (
        <li key={step._key} className="flex gap-6">
          <span className="text-brand-muted font-mono text-sm pt-0.5 shrink-0 w-6 text-right">
            {i + 1}
          </span>
          <div className="flex-1">
            <p className="text-brand-body leading-relaxed">{step.instruction}</p>
            {step.calloutType && step.calloutType !== "none" && (
              <CalloutBlock type={step.calloutType} note={step.calloutNote} />
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
```

**Step 3: Create `app/recipes/[slug]/page.tsx`**

```typescript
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

export default async function RecipePage({ params }: { params: { slug: string } }) {
  const recipe = await client.fetch<Recipe>(recipeBySlugQuery, { slug: params.slug });
  if (!recipe) notFound();

  return (
    <main className="min-h-screen bg-brand-black">
      {/* Hero */}
      <section className="relative">
        {recipe.heroImage ? (
          <div className="aspect-[21/9] overflow-hidden">
            <Image
              src={urlFor(recipe.heroImage).width(1600).height(686).url()}
              alt={recipe.title}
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
          <PainBadge rating={recipe.painRating} size="lg" />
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
            <p className="text-brand-white font-mono">{getPainDescription(recipe.painRating)}</p>
          </div>
          <div>
            <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-1">Time</p>
            <p className="text-brand-white font-mono">{recipe.timeCommitment}</p>
          </div>
          {recipe.yield && (
            <div>
              <p className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-1">Yield</p>
              <p className="text-brand-white font-mono">{recipe.yield}</p>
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
              If you don't know what these are, this recipe will find you out:
            </p>
            <ul className="space-y-2">
              {recipe.skillPrerequisites.map((skill, i) => (
                <li key={i} className="flex items-center gap-3 text-brand-body font-mono text-sm">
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
            <h2 className="text-brand-white font-display text-2xl mb-8">What You'll Need</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {recipe.ingredientGroups.map((group) => (
                <div key={group._key}>
                  <h3 className="text-brand-muted text-xs font-mono uppercase tracking-widest mb-3">
                    {group.groupName}
                  </h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item, i) => (
                      <li key={i} className="text-brand-body text-sm">{item}</li>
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
                You either crushed it or you're ordering pizza.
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
```

**Step 4: Verify recipe page**

Add one recipe in the Sanity studio at `http://localhost:3000/studio`, then navigate to `/recipes/[your-slug]`. Full recipe page should render.

**Step 5: Commit**

```bash
git add .
git commit -m "feat: add individual recipe page with callouts and step list"
```

---

## Task 8: Seed 3 Starter Recipes

**Step 1: Add recipes via Sanity Studio**

Navigate to `http://localhost:3000/studio`. Add the following three recipes to cover pain levels 3, 4, and 5:

1. **Zuni Café Roast Chicken** (Source: Zuni Café Cookbook) — Pain: 3 — Committed Weekend
2. **Beef Wellington** (Source: Gordon Ramsay) — Pain: 4 — Devout
3. **French Laundry Oysters and Pearls** (Source: The French Laundry Cookbook) — Pain: 5 — Martyrdom

For each: write an irreverent description, set time commitment, add 3-5 skill prerequisites, ingredient groups, and 5-8 steps with at least one callout each.

**Step 2: Verify recipes appear**

Check `http://localhost:3000` and `http://localhost:3000/recipes` — recipes should appear in the grid. Navigate into each recipe page.

---

## Task 9: Deploy to Vercel

**Step 1: Push to GitHub**

```bash
git remote add origin https://github.com/YOUR_USERNAME/menu-martyr.git
git branch -M main
git push -u origin main
```

**Step 2: Deploy via Vercel**

```bash
npx vercel
```
Follow the prompts. Connect to your GitHub repo when asked.

**Step 3: Set environment variables in Vercel**

In the Vercel dashboard → Project → Settings → Environment Variables, add:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET` = `production`
- `NEXT_PUBLIC_SANITY_API_VERSION` = `2024-01-01`

**Step 4: Redeploy with env vars**

```bash
npx vercel --prod
```

**Step 5: Add CORS origin in Sanity**

In the Sanity dashboard → Project → API → CORS Origins, add your Vercel URL (e.g. `https://menu-martyr.vercel.app`).

**Step 6: Verify live site**

Navigate to your Vercel URL — full app should be live and recipe data loading.

**Step 7: Final commit**

```bash
git add .
git commit -m "feat: complete Menu Martyr MVP — recipe app with pain ratings and callouts"
git push
```

---

## MVP Complete

The app is live. Share the link with your two test users. Success = both feel like it was made for them.

**V2 Backlog (after validation):**
- Win/Loss tracking with user accounts (Supabase auth)
- Personal recipe scorecards
- Search
- Social sharing ("I survived the Zuni Chicken")
