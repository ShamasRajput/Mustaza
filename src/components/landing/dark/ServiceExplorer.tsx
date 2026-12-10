"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import Image from "next/image";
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
              <span className={`font-mono text-xs ${i === active ? "text-highlight" : ""}`}>0{i + 1}</span>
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
          className="rounded-brand-lg border border-line bg-surface/70 p-10"
        >
          <ServiceDetail service={s} />
        </div>
      </div>

      {/* Mobile / tablet: accordion */}
      <div className="border-t border-line lg:hidden">
        {services.map((svc, i) => (
          <details key={svc.slug} className="faq group border-b border-line" open={i === 0}>
            <summary className="flex items-baseline gap-4 py-5">
              <span className="font-mono text-xs text-highlight">0{i + 1}</span>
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
        <div
          className={`relative mb-7 overflow-hidden rounded-[14px] ring-1 ring-line ${
            media.kind === "photo" ? "" : "flex aspect-[16/8] items-center justify-center bg-[#081232] p-4"
          }`}
        >
          {/* photos fill the box; product mockups and screenshots are shown whole */}
          <Image
            key={service.slug}
            src={media.image}
            alt={media.alt}
            sizes="(min-width: 1024px) 640px, 100vw"
            quality={media.kind === "photo" ? undefined : 90}
            placeholder="blur"
            className={`panel-in ${
              media.kind === "photo" ? "aspect-[16/8] w-full object-cover" : "max-h-full w-auto max-w-full rounded-[8px] object-contain"
            }`}
          />
        </div>
      )}
      <p className="font-mono text-xs uppercase tracking-wide text-highlight">{service.badge}</p>
      {!compact && <h3 className="mt-3 text-3xl">{service.title}</h3>}
      <ul className={`mt-6 grid gap-x-8 gap-y-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        {service.features.map((f) => (
          <li key={f.title} className="border-l border-highlight/50 pl-4">
            <p className="font-semibold">{f.title}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ContactTrigger service={service.name} source={`services:${service.slug}`} className="btn btn-primary">
          Discuss {service.name} <span className="arrow" aria-hidden="true">→</span>
        </ContactTrigger>
        <Link href={service.href} className="link-underline font-semibold text-link">
          Full details
        </Link>
      </div>
    </div>
  );
}
