import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import type { ContactIntent } from "@/components/contact/ContactModalProvider";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrlFor } from "@/lib/whatsapp";
import type { Media } from "@/content/media";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { HeroMedia } from "./HeroMedia";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <>
      <BreadcrumbJsonLd items={items} />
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
    </>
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
  media,
}: {
  media?: Media;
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
        <div className={media ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]" : ""}>
          <div>
            <p className="eyebrow rise mt-10">{eyebrow}</p>
            <h1 className={`rise mt-4 max-w-4xl text-4xl [--d:80ms] sm:text-5xl ${media ? "lg:text-[3.4rem]" : "lg:text-6xl"}`}>{title}</h1>
            <p className="rise mt-6 max-w-3xl text-lg text-muted [--d:180ms] sm:text-xl">{lead}</p>
            {meta && <div className="rise mt-6 max-w-3xl font-mono text-xs leading-relaxed text-muted [--d:240ms]">{meta}</div>}
            <div className="rise mt-9 flex flex-wrap gap-3 [--d:300ms]">
              <ContactTrigger intent={intent} service={service} source={source} className="btn btn-cta btn-primary">
                {primaryLabel} <span className="arrow" aria-hidden="true">→</span>
              </ContactTrigger>
              <a
                href={whatsappUrlFor(service ?? "your services")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cta btn-whatsapp"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25d366]" /> Ask an expert on WhatsApp
              </a>
            </div>
          </div>
          {media && <HeroMedia media={media} eager className="panel-in [--d:250ms] lg:mt-10" />}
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
        <div
          data-reveal=""
          className="relative overflow-hidden rounded-[24px] p-8 text-on-navy shadow-[0_30px_80px_-30px_rgba(31,85,245,0.45)] sm:p-14"
          style={{ background: "linear-gradient(135deg, #0a1538 0%, #102463 45%, #1a44c8 80%, #2f63ff 100%)" }}
        >
          {/* soft light in the far corner and a faint sheen along the top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(45% 70% at 100% 100%, rgba(125,162,255,0.35), transparent 70%), linear-gradient(180deg, rgba(255,255,255,0.06), transparent 30%)",
            }}
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-3xl text-white sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-on-navy-muted">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ContactTrigger intent={intent} service={service} source={source} className="btn btn-cta btn-primary">
                {label} <span className="arrow" aria-hidden="true">→</span>
              </ContactTrigger>
              <a
                href={whatsappUrlFor(service ?? "your services")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cta btn-wa"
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
