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
