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
