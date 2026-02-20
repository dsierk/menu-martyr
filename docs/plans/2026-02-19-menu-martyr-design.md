# Menu Martyr — Design Document
**Date:** 2026-02-19
**Status:** Approved

---

## Concept

A recipe web app for the psychopath in the kitchen. Not weeknight meals — 3-day braises, Michelin-star technique, show-stopping holiday centerpieces that bring you to your knees. The app targets serious home cooks who know advanced technique and want the challenge, the flex, and the bragging rights.

Not for everyone. That's the point.

**Two core personas:**
- **The Achiever** — BCG partner type. Self-taught, competitive, cooking as a flex. Guests are the audience. The recipe is the performance.
- **The Craftsman** — Line cook background. Technique-first, doesn't need hand-holding. Cooking is craft and personal mastery. The difficulty is the point.

Both converge at: elite technique + the flex. Almost no one can do what they do.

---

## Brand Voice

Irreverent. Dark. High stakes. Not supportive or encouraging — you asked for this. The app doesn't welcome you; it challenges you. It doesn't celebrate mediocrity; it records wins and losses honestly. Think CrossFit gym for cooking.

---

## Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js (App Router) |
| CMS | Sanity (recipes managed via visual studio) |
| Styling | Tailwind CSS |
| Hosting | Vercel |

**Why Sanity:** Generous free tier, schema defined in code (version-controlled), visual recipe editor at `yourdomain.sanity.studio` — add/edit recipes without touching code.

---

## Pages (MVP)

| Route | Purpose |
|-------|---------|
| `/` | Homepage — brand statement + recipe grid |
| `/recipes` | Full library, filterable by pain rating |
| `/recipes/[slug]` | Individual recipe — the core experience |

---

## Recipe Data Model

| Field | Type | Notes |
|-------|------|-------|
| `title` | string | Recipe name |
| `source` | string | Cookbook or restaurant origin |
| `description` | string | Irreverent 2-3 sentence hook |
| `pain_rating` | 1–5 | Core difficulty signal |
| `time_commitment` | string | e.g. "3 days. You heard that right." |
| `yield` | string | Servings |
| `skill_prerequisites` | array | Techniques required to attempt |
| `ingredients` | array | Grouped by component |
| `steps` | array of blocks | Ordered steps, each optionally flagged |
| `callouts` | inline on steps | Warning types (see below) |

---

## The Pain Rating System

| Rating | Name | Description |
|--------|------|-------------|
| 1 | Warm-Up | You've done harder things at work |
| 2 | Committed | Your weekend is now spoken for |
| 3 | Suffering | Friends will ask what happened to you |
| 4 | Devout | This is your personality now |
| 5 | Martyrdom | Only the worthy attempt this. Most fail. |

---

## Step-Level Callout Types

| Type | Signal | Meaning |
|------|--------|---------|
| 🔥 Don't blow it | Critical technique | Failure here cascades through the whole dish |
| ⏱️ Timing matters | Precision required | No winging it |
| 💀 Point of no return | Threshold crossed | No recovering if this goes wrong |

---

## UI Design

**Aesthetic:** Dark background, high-contrast photography, brutal typography. Not warm. Not welcoming. Dramatic.

**Homepage:**
- Headline challenges, doesn't welcome: *"Not every recipe is meant for you."*
- Recipe grid: dish name, source, pain rating badge, time commitment
- The grid is the gatekeep

**Recipe Page — three zones:**

1. **Header — set the stakes**
   - Full-bleed hero image
   - Pain rating badge (prominent)
   - Time commitment
   - Skill prerequisites checklist (*"If you don't know what spatchcocking is, close the app."*)
   - Irreverent description that warns, not sells

2. **Ingredients — organized by component**
   - Grouped by dish component
   - Clean, scannable, no fluff

3. **Steps — where the experience lives**
   - Numbered, sequential
   - Warning callouts inline — visually distinct, impossible to miss
   - Critical steps: dark card treatment, bold callout type
   - Final step ends with a binary: *"You either crushed it or you're ordering pizza. No in-between."*

---

## MVP Scope

**In:**
- Homepage, recipe browse, individual recipe pages
- 5–10 hand-curated recipes spanning the full pain rating range
- Sanity studio configured for no-code recipe management
- Full dark/irreverent visual design
- Filter by pain rating on browse page

**Out (V2+):**
- Win/Loss tracking (requires auth)
- User accounts
- Search (not needed at 5-10 recipes)
- Comments / community features
- Shopping lists / meal planning
- Mobile app
- Recipe submission from users

---

## Success Criteria (MVP)

Share the link with two test users: the BCG partner and the line cook. Success = both feel like the app *gets* them. Not measuring signups. Measuring: *"Does this feel like it was made for me?"*
