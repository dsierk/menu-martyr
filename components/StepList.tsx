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
