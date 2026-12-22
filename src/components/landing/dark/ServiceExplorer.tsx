"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { MediaBox } from "@/components/visuals/MediaBox";
import type { Service } from "@/content/site";
import { pageMedia } from "@/content/media";

/**
 * Master–detail service explorer for the dark landing page: vertical tabs
 * on desktop, an accordion on small screens. Content arrives as props so
 * the parent stays a Server Component.
 */
export function ServiceExplorer({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];

  function onKeyDown(e: React.KeyboardEvent) {
    const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + services.length) % services.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      {/* Desktop: vertical tabs */}
      <div className="hidden gap-12 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]">
        <div role="tablist" aria-orientation="vertical" aria-label="Services" onKeyDown={onKeyDown} className="border-t border-line">
          {services.map((svc, i) => (
            <button
              key={svc.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${base}-t-${i}`}
              aria-selected={i === active}
              aria-controls={`${base}-p`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex w-full items-baseline gap-5 border-b border-line py-5 text-left transition-colors ${
                i === active ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span className="font-display text-2xl font-bold">{svc.name}</span>
              <span
                aria-hidden="true"
                className={`ml-auto transition-all ${i === active ? "translate-x-0 text-highlight opacity-100" : "-translate-x-2 opacity-0"}`}
              >
                →
              </span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`${base}-p`}
          aria-labelledby={`${base}-t-${active}`}
        >
          <ServiceDetail service={s} />
        </div>
      </div>

      {/* Mobile / tablet: accordion */}
      <div className="border-t border-line lg:hidden">
        {services.map((svc, i) => (
          <details key={svc.slug} className="faq group border-b border-line" open={i === 0}>
            <summary className="flex items-baseline gap-4 py-5">
              <span className="font-display text-xl font-bold">{svc.name}</span>
              <span className="faq-icon ml-auto text-xl text-muted" aria-hidden="true">+</span>
            </summary>
            <div className="pb-8">
              <ServiceDetail service={svc} compact />
            </div>
          </details>
        ))}
      </div>
    </>
  );
}

function ServiceDetail({ service, compact }: { service: Service; compact?: boolean }) {
  const media = pageMedia[service.href];
  return (
    <div>
      {media && (
        <MediaBox
          key={service.slug}
          media={media}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="mb-7 rounded-[14px]"
          imageClassName="panel-in"
        />
      )}
      {!compact && <h3 className="text-2xl">{service.title}</h3>}
      <p className={`max-w-2xl text-muted ${compact ? "" : "mt-3"}`}>{service.summary}</p>
      <Link href={service.href} className="link-underline mt-5 inline-block font-semibold text-link">
        See details<span className="sr-only"> about {service.name}</span> <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
