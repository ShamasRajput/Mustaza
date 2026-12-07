import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import type { ContactIntent } from "@/components/contact/ContactModalProvider";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrlFor } from "@/lib/whatsapp";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
        <li>
          <Link href="/" className="hover:text-ink">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.href ? (
              <Link href={item.href} className="hover:text-ink">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Inner-page hero: ruled paper, left-aligned, CTA pair. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  meta,
  service,
  intent = "review",
  primaryLabel = "Book a free review",
  source,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  lead: string;
  meta?: React.ReactNode;
  service?: string;
  intent?: ContactIntent;
  primaryLabel?: string;
  source: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: "linear-gradient(to bottom, transparent 39px, var(--line) 40px)",
          backgroundSize: "100% 40px",
          maskImage: "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />
      <div className="container-x relative pb-16 pt-10 sm:pb-20 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow rise mt-10">{eyebrow}</p>
        <h1 className="rise mt-4 max-w-4xl text-4xl [--d:80ms] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="rise mt-6 max-w-3xl text-lg text-muted [--d:180ms] sm:text-xl">{lead}</p>
        {meta && <div className="rise mt-6 max-w-3xl font-mono text-xs leading-relaxed text-muted [--d:240ms]">{meta}</div>}
        <div className="rise mt-9 flex flex-col gap-3 [--d:300ms] sm:flex-row">
          <ContactTrigger intent={intent} service={service} source={source} className="btn btn-primary">
            {primaryLabel} <span className="arrow" aria-hidden="true">→</span>
          </ContactTrigger>
          <a
            href={whatsappUrlFor(service ?? "your services")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25d366]" /> Ask an expert on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/** Closing conversion block used on every inner page. */
export function CtaPanel({
  title,
  text,
  service,
  intent = "review",
  source,
  label = "Book a free review",
}: {
  title: string;
  text: string;
  service?: string;
  intent?: ContactIntent;
  source: string;
  label?: string;
}) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden bg-navy p-8 text-on-navy sm:p-14">
          <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -bottom-20 -right-16 h-96 w-96 text-white/[0.04]">
            <path d="M0 400 V170 C0 110 40 78 95 58 C140 42 170 28 200 0 C230 28 260 42 305 58 C360 78 400 110 400 170 V400 Z" fill="currentColor" />
          </svg>
          <div className="relative max-w-3xl">
            <h2 className="text-3xl text-white sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-on-navy-muted">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ContactTrigger intent={intent} service={service} source={source} className="btn btn-primary">
                {label} <span className="arrow" aria-hidden="true">→</span>
              </ContactTrigger>
              <a
                href={whatsappUrlFor(service ?? "your services")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <div data-reveal="" className="max-w-3xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 text-3xl sm:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg text-muted">{lead}</p>}
    </div>
  );
}
