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
