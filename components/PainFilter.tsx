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
    <div className="flex flex-wrap gap-2 items-center" role="group" aria-label="Filter by pain level">
      <span className="text-brand-muted text-xs font-mono uppercase tracking-widest mr-2">
        Pain Level:
      </span>
      <button
        onClick={() => setFilter(null)}
        aria-pressed={!active}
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
          aria-pressed={active === String(r)}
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
