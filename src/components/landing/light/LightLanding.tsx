import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { WhatsAppIcon } from "@/components/icons";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { ReceiptDemo } from "@/components/visuals/ReceiptDemo";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import {
  facts,
  fbrPaths,
  fbrRequirements,
  fbrSources,
  integrationSteps,
  landingFaqs,
  offices,
  principles,
  reasons,
  services,
  site,
  stack,
} from "@/content/site";
import { telHref, whatsappUrl, whatsappUrlFor } from "@/lib/whatsapp";

/**
 * Landing A — "Ledger" (light).
 * Editorial, ruled and squared: paper background, navy ink, numbered
 * sections like a printed ledger, one navy feature block for contrast.
 */
export function LightLanding() {
  return (
    <>
      <HeroSection />
      <FactsStrip />
      <ServicesSection />
      <ComplianceSection />
      <BenefitsSection />
      <ProcessSection />
      <TrustSection />
      <FAQSection />
      <CTASection />
      <FaqJsonLd faqs={landingFaqs} />
    </>
  );
}

function SectionMark({ n, label }: { n: string; label: string }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      <span className="text-ink">§{n}</span>
      <span className="h-px w-10 bg-line-strong/30" aria-hidden="true" />
      {label}
    </p>
  );
}

/* ---------------- Stage 1 — Attention ---------------- */

function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      {/* ledger rules */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: "linear-gradient(to bottom, transparent 39px, var(--line) 40px)",
          backgroundSize: "100% 40px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />
      <div className="container-x relative grid grid-cols-1 gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center">
          <p className="eyebrow">Karachi · London — FBR · SRB · UAE FTA</p>
          <h1 id="hero-title" className="mt-6 text-[2.4rem] leading-[1.08] sm:text-[3.4rem] lg:text-[3.9rem]">
            Software that runs your business and keeps it{" "}
            <span className="relative whitespace-nowrap text-accent">
              tax-ready.
              <svg aria-hidden="true" viewBox="0 0 300 12" className="absolute -bottom-2 left-0 h-3 w-full text-accent/40" preserveAspectRatio="none">
                <path d="M2 8 C 60 2, 120 12, 180 6 S 280 4, 298 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 max-w-[38rem] text-lg text-muted sm:text-xl">
            FBR digital invoicing, ERPNext, billing and HR software, set up for you, connected to FBR and SRB, and
            supported by engineers you can actually reach.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ContactTrigger intent="review" source="hero" className="btn btn-primary text-base">
              Book a free FBR review <span className="arrow" aria-hidden="true">→</span>
            </ContactTrigger>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp text-base">
              <WhatsAppIcon className="h-5 w-5 text-[#1faa52]" /> Ask an expert on WhatsApp
            </a>
          </div>
          <p className="mt-5 text-sm text-muted">
            Or start a{" "}
            <ContactTrigger intent="trial" source="hero-trial" className="link-underline font-semibold text-ink">
              30-day free trial
            </ContactTrigger>{" "}
            of Easy Invoicing or ERPNext, with the FBR connection included.
          </p>
        </div>
        <div className="flex items-center justify-center lg:justify-end">
          <ReceiptDemo />
        </div>
      </div>
    </section>
  );
}

function FactsStrip() {
  return (
    <section aria-label="At a glance" className="border-b border-line bg-surface">
      <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div
            key={f.label}
            className={`py-7 pr-4 sm:py-9 ${i % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : ""} ${
              i === 2 ? "border-t border-line lg:border-l lg:border-t-0 lg:pl-8" : ""
            } ${i === 3 ? "border-t border-line lg:border-t-0" : ""}`}
          >
            <dt className="eyebrow">{f.label}</dt>
            <dd className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{f.value}</dd>
            <dd className="mt-1 text-sm text-muted">{f.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------- Stage 2 — Interest ---------------- */

function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <SectionMark n="01" label="Software" />
            <h2 id="services-title" className="mt-5 text-4xl sm:text-5xl">
              Everything you need to run and comply
            </h2>
          </div>
          <p className="max-w-xl text-lg text-muted lg:justify-self-end">
            Enterprise control, fast counter billing and payroll, each one connected to FBR, SRB or the UAE FTA
            where it matters.
          </p>
        </div>

        <ol className="mt-14 border-t-2 border-line-strong">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal className="group grid gap-4 border-b border-line py-8 transition-colors hover:bg-surface sm:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1.3fr)_auto] sm:items-baseline sm:gap-8 sm:px-3">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl sm:text-[1.75rem]">
                    <Link href={s.href} className="link-underline">
                      {s.name}
                    </Link>
                  </h3>
                  {s.featured && (
                    <span className="mt-2 inline-block border border-ink px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wide">
                      {s.badge}
                    </span>
                  )}
                </div>
                <p className="text-muted">{s.summary}</p>
                <ContactTrigger
                  service={s.name}
                  source={`services:${s.slug}`}
                  className="justify-self-start whitespace-nowrap font-semibold text-link sm:justify-self-end"
                >
                  <span className="link-underline">Ask about this</span> <span aria-hidden="true">→</span>
                </ContactTrigger>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 bg-accent-soft p-7 sm:flex-row sm:items-center sm:p-9">
          <p className="font-display text-2xl font-bold">Not sure which one fits? Tell us how you bill today.</p>
          <ContactTrigger intent="general" source="services-band" className="btn btn-primary">
            Get a recommendation <span className="arrow" aria-hidden="true">→</span>
          </ContactTrigger>
        </div>
      </div>
    </section>
  );
}

function ComplianceSection() {
  return (
    <section id="fbr" aria-labelledby="fbr-title" className="bg-navy py-20 text-on-navy sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow !text-on-navy-muted">§02 — FBR digital invoicing</p>
            <h2 id="fbr-title" className="mt-5 text-4xl text-white sm:text-5xl">
              What FBR now expects from every sales tax invoice
            </h2>
            <p className="mt-6 text-lg text-on-navy-muted">
              All sales-tax-registered businesses are expected to integrate. We connect your counter or ERP so the
              IRN and QR code arrive at the moment of sale, without slowing the queue.
            </p>
            <p className="mt-6 font-mono text-xs leading-relaxed text-on-navy-muted">Sources: {fbrSources}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ContactTrigger intent="review" source="fbr-section" className="btn btn-primary">
                Check which route fits you
              </ContactTrigger>
              <Link href="/fbr-digital-invoicing" className="btn btn-on-navy">
                Read the full guide
              </Link>
            </div>
          </div>

          <div className="space-y-14">
            <div>
              <h3 className="eyebrow !text-on-navy-muted">The requirement</h3>
              <ol className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {fbrRequirements.map((r, i) => (
                  <li key={r.title} className="grid grid-cols-[3rem_1fr] gap-4 py-6">
                    <span className="font-display text-3xl font-semibold text-accent">{i + 1}</span>
                    <div>
                      <p className="text-xl font-bold text-white">{r.title}</p>
                      <p className="mt-1 text-on-navy-muted">{r.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="eyebrow !text-on-navy-muted">Three ways to connect</h3>
              <div className="mt-4 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
                {fbrPaths.map((p) => (
                  <div key={p.title} className="bg-navy p-6">
                    <p className="font-display text-lg font-bold text-white">{p.title}</p>
                    <p className="mt-2 text-sm text-on-navy-muted">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stage 3 — Trust ---------------- */

function BenefitsSection() {
  return (
    <section id="why" aria-labelledby="why-title" className="py-20 sm:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <SectionMark n="03" label="Why Mustaza" />
          <h2 id="why-title" className="mt-5 text-4xl sm:text-5xl">
            Built by engineers with Karachi roots and London standards
          </h2>
          <blockquote className="mt-10 border-l-4 border-accent pl-6">
            <p className="font-display text-2xl font-bold leading-snug">
              “Businesses deserve software that works reliably under real-world conditions, from unstable internet
              to changing tax rules.”
            </p>
            <footer className="mt-3 text-sm text-muted">Why Mustaza was founded</footer>
          </blockquote>
        </div>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 80} className="border-t-2 border-line-strong py-7">
              <h3 className="text-2xl">{r.title}</h3>
              <p className="mt-3 text-muted">{r.desc}</p>
            </Reveal>
          ))}
          <div className="sm:col-span-2">
            <ContactTrigger intent="callback" source="why" className="btn btn-outline mt-4">
              Speak to a lead engineer
            </ContactTrigger>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stage 4 — Consideration ---------------- */

function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-y border-line bg-surface py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionMark n="04" label="How it works" />
            <h2 id="process-title" className="mt-5 max-w-2xl text-4xl sm:text-5xl">
              FBR and SRB integration in four steps
            </h2>
          </div>
          <p className="max-w-md text-muted">
            Most businesses are set up the same day once FBR credentials are ready. Larger ERPNext projects get a
            timeline before we start.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-line-strong/25 md:block" />
          {integrationSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="relative">
              <span className="relative z-10 flex h-9 w-9 items-center justify-center border-2 border-ink bg-surface font-mono text-sm font-bold">
                {i + 1}
              </span>
              <h3 className="mt-6 text-2xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ContactTrigger intent="review" source="process" className="btn btn-primary">
            Start with step one: a free review <span className="arrow" aria-hidden="true">→</span>
          </ContactTrigger>
          <a href={telHref} className="link-underline font-semibold">
            or call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section id="about" aria-labelledby="trust-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionMark n="05" label="On the record" />
        <div className="mt-5 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 id="trust-title" className="text-4xl sm:text-5xl">
              Proof you can check, not logos we can&apos;t show
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted">
              We keep client financial and tax data strictly confidential, so we don&apos;t publish client logos
              without consent. In your first consultation we&apos;ll show you the software working instead: a live
              demo and sandbox workflow.
            </p>
            <ContactTrigger intent="demo" source="trust" className="btn btn-primary mt-8">
              Request a live demo <span className="arrow" aria-hidden="true">→</span>
            </ContactTrigger>

            <dl className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
              {principles.slice(0, 3).map((p) => (
                <div key={p.title} className="bg-bg p-6">
                  <dt className="font-display text-lg font-bold">{p.title}</dt>
                  <dd className="mt-2 text-sm text-muted">{p.desc}</dd>
                </div>
              ))}
              <div className="bg-bg p-6">
                <dt className="font-display text-lg font-bold">Open stack</dt>
                <dd className="mt-2 font-mono text-sm text-muted">{stack.join(" / ")}</dd>
              </div>
            </dl>
          </div>

          <div className="grid content-start gap-6">
            {offices.map((o) => (
              <article key={o.city} className="relative overflow-hidden border border-line bg-surface p-7 sm:p-9">
                <svg aria-hidden="true" viewBox="-4 -4 408 408" className="absolute right-7 top-7 h-16 w-16 text-accent/35">
                  <path d="M0 400 V170 C0 110 40 78 95 58 C140 42 170 28 200 0 C230 28 260 42 305 58 C360 78 400 110 400 170 V400 Z" fill="none" stroke="currentColor" strokeWidth="10" />
                </svg>
                <p className="eyebrow">{o.country}</p>
                <h3 className="mt-2 text-3xl">{o.city}</h3>
                <p className="mt-4">{o.address}</p>
                {o.phone && (
                  <a href={telHref} className="mt-1 inline-block font-mono text-sm text-link">
                    {o.phone}
                  </a>
                )}
                <p className="mt-4 text-sm text-muted">{o.note}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-bg-alt py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionMark n="06" label="Questions" />
          <h2 id="faq-title" className="mt-5 text-4xl sm:text-5xl">
            Straight answers
          </h2>
          <p className="mt-5 text-muted">
            Rules change through SROs and circulars. If your situation isn&apos;t covered here, ask an engineer.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ContactTrigger intent="general" source="faq" className="btn btn-primary">
              Ask your question
            </ContactTrigger>
            <a
              href={whatsappUrlFor("FBR digital invoicing")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#1faa52]" /> Ask on WhatsApp
            </a>
          </div>
        </div>
        <FaqList faqs={landingFaqs} />
      </div>
    </section>
  );
}

/* ---------------- Stage 5/6 — Conversion ---------------- */

function CTASection() {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="grid overflow-hidden border-2 border-ink lg:grid-cols-[1.4fr_1fr]">
          <div className="p-8 sm:p-14">
            <p className="eyebrow">Ready when you are</p>
            <h2 id="cta-title" className="mt-4 text-4xl sm:text-[3.4rem]">
              Tell us how you bill today. We&apos;ll show you the fastest route to compliance.
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ContactTrigger intent="review" source="final-cta" className="btn btn-primary text-base">
                Book a free FBR review <span className="arrow" aria-hidden="true">→</span>
              </ContactTrigger>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa text-base">
                <WhatsAppIcon className="h-5 w-5" /> Start a WhatsApp chat
              </a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8 bg-navy p-8 text-on-navy sm:p-14">
            <dl className="space-y-6">
              <div>
                <dt className="eyebrow !text-on-navy-muted">Call or WhatsApp</dt>
                <dd className="mt-1 font-display text-3xl font-bold">
                  <a href={telHref} className="hover:underline">{site.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-on-navy-muted">Email</dt>
                <dd className="mt-1 text-lg">
                  <a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a>
                </dd>
              </div>
            </dl>
            <p className="text-sm text-on-navy-muted">We reply {site.responseTime}. Offices in Karachi and London.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
