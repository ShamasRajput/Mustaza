import { Reveal } from "@/components/ui/Reveal";
import type { Feature, Step } from "@/content/site";

/** Open grid of title + text pairs: no boxes, rules or numbers. */
export function FeatureGrid({ items, className = "mt-12" }: { items: Feature[]; className?: string }) {
  const cols = items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <ul className={`grid gap-10 md:gap-x-14 md:gap-y-12 ${cols} ${className}`}>
      {items.map((f, i) => (
        <Reveal as="li" key={f.title} delay={(i % 3) * 80}>
          <h3 className="text-xl">{f.title}</h3>
          <p className="mt-2 text-muted">{f.desc}</p>
        </Reveal>
      ))}
    </ul>
  );
}

const STEP_COLS = ["", "", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"];

/** Real sequences only, so these keep their step numbers. */
export function StepGrid({ steps }: { steps: Step[] }) {
  return (
    <ol className={`mt-12 grid gap-10 md:gap-8 ${STEP_COLS[steps.length] ?? "md:grid-cols-4"}`}>
      {steps.map((s, i) => (
        <li key={s.title}>
          {steps.length > 1 && <span className="text-sm font-semibold text-highlight">Step {i + 1}</span>}
          <h3 className="mt-1 text-xl">{s.title}</h3>
          <p className="mt-2 text-muted">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}
