import type { Faq } from "@/content/site";

/** Accessible accordion on native <details>; no JavaScript required. */
export function FaqList({ faqs, className = "" }: { faqs: Faq[]; className?: string }) {
  return (
    <div className={`border-t border-line ${className}`}>
      {faqs.map((f) => (
        <details key={f.q} className="faq group border-b border-line">
          <summary className="flex items-start justify-between gap-6 py-5 text-left">
            <h3 className="font-sans text-[1.05rem] font-semibold leading-snug tracking-normal sm:text-lg">{f.q}</h3>
            <span
              aria-hidden="true"
              className="faq-icon mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line text-lg leading-none text-muted group-hover:border-line-strong"
            >
              +
            </span>
          </summary>
          <p className="max-w-[46rem] pb-6 pr-12 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
