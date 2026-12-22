import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ContactForm } from "@/components/contact/ContactForm";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { ConsolePanel } from "@/components/visuals/ConsolePanel";
import { TransmissionLog } from "@/components/visuals/TransmissionLog";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { JurisdictionSwitcher } from "./JurisdictionSwitcher";
import { ServiceExplorer } from "./ServiceExplorer";
import { OnePageShowcase } from "@/components/landing/OnePageShowcase";
import { HeroMedia } from "@/components/pages/HeroMedia";
import Image from "next/image";
import { mockups, photos } from "@/content/media";
import {
  facts,
  fbrSources,
  integrationSteps,
  landingFaqs,
  offices,
  reasons,
  services,
  site,
  stack,
} from "@/content/site";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

/**
 * Landing B — "Lamplight" (dark).
 * Deep navy, light coming through the dome arch of the logo, gold used
 * sparingly for action and emphasis. Interactive where the light page is
 * printed: jurisdiction tabs, a service explorer, an inline form at the end.
 */
export function DarkLanding() {
  return (
    <>
      <HeroSection />
      <div className="overflow-hidden bg-bg-alt pb-14 lg:hidden">
        <ConsolePanel className="mx-auto aspect-[5/6] w-[min(100%_-_2.5rem,440px)]">
          <TransmissionLog />
        </ConsolePanel>
      </div>
      <JurisdictionSection />
      <ServicesSection />
      <OnePageSection />
      <GrowthBand />
      <BenefitsSection />
      <ProcessSection />
      <TrustSection />
      <FAQSection />
      <FinalConversion />
      <FaqJsonLd faqs={landingFaqs.slice(0, 4)} />
    </>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p data-reveal="" className="text-[0.8rem] font-semibold uppercase tracking-[0.03em] text-highlight">{children}</p>;
}

/* ---------------- Attention ---------------- */

function HeroSection() {
  return (
    // Exactly one screen under the 4.5rem header at any window size: type,
    // spacing and the console panel scale with the viewport height (svh).
    <section aria-labelledby="hero-title" className="relative flex min-h-[calc(100svh_-_4.5rem_-_1px)] flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 78% 35%, rgba(61,107,255,0.16), transparent 65%), radial-gradient(35% 30% at 78% 70%, rgba(79,123,255,0.07), transparent 70%), linear-gradient(180deg, #050b22 0%, #06102c 100%)",
        }}
      />

      <div className="container-x relative grid flex-1 grid-cols-1 items-center gap-8 pt-[clamp(0.75rem,3.5svh,3rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:pt-[clamp(1rem,3svh,2.5rem)]">
        <div className="lg:self-center lg:pb-[clamp(1rem,4svh,3rem)]">
          <Kicker>FBR · SRB · UAE FTA — Karachi &amp; London</Kicker>
          <h1
            id="hero-title"
            className="mt-[clamp(0.75rem,2.5svh,1.5rem)] text-[clamp(2rem,5.6svh,2.4rem)] leading-[1.08] text-white sm:text-[clamp(2.4rem,6svh,3.4rem)] lg:text-[clamp(2.6rem,6.4svh,3.9rem)]"
          >
            <span className="rise block [--d:80ms] sm:whitespace-nowrap">Bill at full speed.</span>
            <span className="rise mt-1 block [--d:180ms] sm:whitespace-nowrap"><span className="text-sheen text-highlight">Stay tax&#8209;ready.</span></span>
          </h1>
          <p className="rise mt-[clamp(0.75rem,3svh,1.75rem)] max-w-[34rem] text-base leading-relaxed text-muted [--d:280ms] sm:text-lg lg:text-xl">
            Billing and ERP software that reports every invoice to FBR, SRB or the UAE FTA. We set it up and support
            you.
          </p>
          <div className="rise mt-[clamp(1rem,3.6svh,2.25rem)] grid grid-cols-2 gap-3 [--d:380ms] sm:flex sm:flex-wrap">
            <ContactTrigger intent="review" source="hero-dark" className="btn btn-cta btn-primary px-3 sm:px-[1.4rem]">
              <span className="sm:hidden">Free review</span>
              <span className="hidden sm:inline">Get a free compliance review</span>{" "}
              <span className="arrow" aria-hidden="true">→</span>
            </ContactTrigger>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-cta btn-whatsapp px-3 sm:px-[1.4rem]">
              <WhatsAppIcon className="h-5 w-5 text-[#25d366]" />
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">Ask an expert on WhatsApp</span>
            </a>
          </div>
          <p className="rise mt-[clamp(0.75rem,2.5svh,1.5rem)] hidden text-sm text-muted [--d:460ms] sm:block">
            Prefer to try it first?{" "}
            <ContactTrigger intent="trial" source="hero-dark-trial" className="link-underline font-semibold text-ink">
              Start a 30-day free trial
            </ContactTrigger>
          </p>
        </div>

        <ConsolePanel className="panel-in mb-4 ml-auto hidden aspect-[5/6] h-[clamp(300px,calc(94svh_-_14rem),530px)] [--d:250ms] lg:block">
          <TransmissionLog />
        </ConsolePanel>
      </div>

      {/* horizon: the wave from the Mustaza mark */}
      <div aria-hidden="true" className="relative mt-[clamp(0.5rem,2svh,1.5rem)] h-[clamp(1.25rem,5svh,5rem)] lg:-mt-[clamp(1.5rem,5svh,3.5rem)] lg:h-[clamp(3rem,9svh,7rem)]">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="horizon-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#4f7bff" stopOpacity="0" />
              <stop offset="0.55" stopColor="#9db6ff" stopOpacity="0.9" />
              <stop offset="0.8" stopColor="#4f7bff" stopOpacity="0.6" />
              <stop offset="1" stopColor="#4f7bff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 78 C 260 18, 520 14, 760 52 S 1180 104, 1440 40 V110 H0 Z" fill="var(--bg-alt)" />
          <path d="M0 78 C 260 18, 520 14, 760 52 S 1180 104, 1440 40" pathLength={1} className="draw-line" fill="none" stroke="url(#horizon-stroke)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* facts band on the "ground" */}
      <div className="relative bg-bg-alt">
        <dl className="container-x grid grid-cols-2 gap-y-[clamp(1rem,3svh,2rem)] pb-[clamp(1.25rem,4.5svh,4rem)] pt-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} data-reveal="" style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className={`pr-4 ${i % 2 === 1 ? "border-l border-line pl-5 lg:pl-8" : ""} ${i === 2 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}>
              <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.03em] text-highlight">{f.label}</dt>
              <dd className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-[clamp(1.4rem,3.6svh,1.75rem)]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- Interest ---------------- */

function JurisdictionSection() {
  return (
    <section id="compliance" aria-labelledby="jur-title" className="border-y border-line bg-bg-alt py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-3xl">
          <Kicker>Who do you report to?</Kicker>
          <h2 data-reveal="" id="jur-title" className="mt-5 text-4xl text-ink sm:text-5xl">
            Three tax authorities. One setup.
          </h2>
        </div>
        <div data-reveal="" className="mt-14">
          <JurisdictionSwitcher />
        </div>
        <p className="mt-12 max-w-3xl font-mono text-xs leading-relaxed text-muted">
          Sources: {fbrSources} Confirm your liability with FBR/SRB or your tax adviser.
        </p>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-light py-20 sm:py-28">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Kicker>The software</Kicker>
            <h2 data-reveal="" id="services-title" className="mt-5 text-4xl text-ink sm:text-5xl">
              Pick where you are. We&apos;ll take it from there.
            </h2>
          </div>
          <Link href="/services" className="link-underline font-semibold text-link">
            All services
          </Link>
        </div>
        <div data-reveal="">
          <ServiceExplorer services={services} />
        </div>
      </div>
    </section>
  );
}

function OnePageSection() {
  return (
    <section id="one-page" aria-labelledby="onepage-title" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(61,107,255,0.22), transparent 65%)" }}
      />
      <div className="container-x relative">
        <div className="max-w-3xl">
          <Kicker>Easy Invoicing</Kicker>
          <h2 data-reveal="" id="onepage-title" className="mt-5 text-4xl text-ink sm:text-5xl">
            One page. No screen-hopping.
          </h2>
          <p data-reveal="" className="mt-5 text-lg text-muted">
            Add a new customer or item without leaving the invoice.
          </p>
        </div>
        <div data-reveal="" className="mt-12">
          <OnePageShowcase />
        </div>
      </div>
    </section>
  );
}

function GrowthBand() {
  return (
    <section aria-labelledby="growth-title" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(61,107,255,0.22), transparent 65%)" }}
      />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <Kicker>Grows with you</Kicker>
          <h2 data-reveal="" id="growth-title" className="mt-5 text-4xl text-ink sm:text-[3.4rem] sm:leading-[1.05]">
            From one counter to every branch.
          </h2>
          <p data-reveal="" className="mt-5 text-lg text-muted">
            Same software, same FBR connection. No per-user licence fees.
          </p>
          <div data-reveal="" className="mt-9 flex flex-wrap gap-3">
            <ContactTrigger intent="trial" source="growth-band" className="btn btn-cta btn-primary">
              Start a 30-day free trial <span className="arrow" aria-hidden="true">→</span>
            </ContactTrigger>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-cta btn-whatsapp">
              <WhatsAppIcon className="h-5 w-5 text-[#25d366]" /> Ask an expert on WhatsApp
            </a>
          </div>
        </div>
        <div data-reveal="">
          <HeroMedia
            media={{
              kind: "graphic",
              image: mockups.erpnextDashboard,
              alt: "Mustaza ERPNext accounting dashboard with sales, expenses, quick shortcuts and key reports",
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust ---------------- */

function BenefitsSection() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden border-y border-line py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(61,107,255,0.25), transparent 65%)" }}
      />
      <div className="container-x relative">
        <Kicker>Why businesses choose Mustaza</Kicker>
        <h2 data-reveal="" id="why-title" className="mt-5 max-w-4xl text-4xl text-ink sm:text-[3.4rem]">
          Engineers who pick up. Software that works offline.
        </h2>
        <ol className="mt-16 grid gap-y-12 md:grid-cols-2 md:gap-x-16">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 90} className={`flex gap-6 ${i % 2 === 1 ? "md:translate-y-14" : ""}`}>
              <span className="font-display text-5xl font-semibold leading-none text-highlight/80">{i + 1}</span>
              <div>
                <h3 className="text-2xl text-ink">{r.title}</h3>
                <p className="mt-2 text-muted">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-24 flex flex-wrap items-center gap-4">
          <ContactTrigger intent="callback" source="why-dark" className="btn btn-cta btn-primary">
            Request a callback
          </ContactTrigger>
          <a href={telHref} className="btn btn-cta btn-outline">
            <PhoneIcon className="h-5 w-5" /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Consideration ---------------- */

function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-light overflow-x-clip border-y border-line py-20 sm:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker>From review to go-live</Kicker>
          <h2 data-reveal="" id="process-title" className="mt-5 text-4xl text-ink sm:text-5xl">
            Four steps. Usually one day for FBR.
          </h2>
          <ContactTrigger intent="review" source="process-dark" className="btn btn-cta btn-primary mt-9">
            Book step one <span className="arrow" aria-hidden="true">→</span>
          </ContactTrigger>
          <figure data-reveal="" className="mt-12">
            <HeroMedia
              media={{
                kind: "graphic",
                image: mockups.fbrInvoice,
                alt: "Sample FBR digital tax invoice with line items, sales tax and the FBR QR code",
              }}
            />
            <figcaption className="mt-3 font-mono text-xs text-muted">After go-live: every invoice carries FBR&apos;s number and QR code.</figcaption>
          </figure>
        </div>
        <ol className="relative border-l border-line pl-10">
          {integrationSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="relative pb-14 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[3.05rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-highlight bg-bg"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-highlight" />
              </span>
              <p className="font-mono text-xs text-highlight">STEP 0{i + 1}</p>
              <h3 className="mt-2 text-3xl text-ink">{s.title}</h3>
              <p className="mt-3 max-w-md text-lg text-muted">{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section id="about" aria-labelledby="trust-title" className="border-y border-line bg-bg-alt py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Kicker>On the record</Kicker>
            <h2 data-reveal="" id="trust-title" className="mt-5 text-4xl text-ink sm:text-5xl">
              We don&apos;t name clients. We show you the system.
            </h2>
            <p className="mt-6 text-lg text-muted">Client data stays confidential. Book a live demo instead.</p>
            <ContactTrigger intent="demo" source="trust-dark" className="btn btn-cta btn-primary mt-9">
              Request a live demo
            </ContactTrigger>
          </div>
          <div data-reveal="" className="grid gap-px overflow-hidden rounded-brand-lg border border-line bg-line sm:grid-cols-2">
            {offices.map((o) => (
              <div key={o.city} className="group relative min-h-[240px] overflow-hidden bg-surface p-8">
                <Image
                  src={o.city === "London" ? photos.london : photos.karachi}
                  quality={85}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 320px, 100vw"
                  className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,23,57,0.05),rgba(12,23,57,0.85)_85%)]" />
                <div className="relative flex h-full flex-col justify-end">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-white/70">{o.country}</p>
                  <p className="mt-2 font-display text-3xl font-bold text-white">{o.city}</p>
                  <p className="mt-3 text-white/85">{o.address}</p>
                </div>
              </div>
            ))}
            <div className="bg-surface p-8 sm:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-wide text-muted">Built on open technology</p>
              <p className="mt-3 font-mono text-lg text-highlight">{stack.join("  ·  ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-light py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker>Common questions</Kicker>
            <h2 data-reveal="" id="faq-title" className="mt-5 text-4xl text-ink sm:text-5xl">
              Before you ask
            </h2>
          </div>
          <ContactTrigger intent="general" source="faq-dark" className="link-underline self-start font-semibold text-link md:self-auto">
            Have a different question? Ask an engineer →
          </ContactTrigger>
        </div>
        <div data-reveal="" className="mt-12 grid gap-x-14 md:grid-cols-2">
          <FaqList faqs={landingFaqs.slice(0, 2)} />
          <FaqList faqs={landingFaqs.slice(2, 4)} className="md:border-t" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final conversion: inline form + WhatsApp ---------------- */

function FinalConversion() {
  return (
    <section id="contact" aria-labelledby="final-title" className="relative isolate overflow-hidden py-24 sm:py-32">
      <Image src={photos.karachi} alt="" fill sizes="100vw" quality={85} placeholder="blur" className="-z-20 object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, rgba(5,11,34,0.92), rgba(5,11,34,0.55) 40%, rgba(5,11,34,0.85))" }}
      />
      <div className="container-x relative">
        <div data-reveal="" className="grid overflow-hidden rounded-[28px] border border-white/15 bg-surface/85 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)] backdrop-blur-md lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative flex flex-col justify-between gap-10 border-b border-line p-8 sm:p-12 lg:border-b-0 lg:border-r">
            <div>
              <Kicker>Talk to us</Kicker>
              <h2 data-reveal="" id="final-title" className="mt-5 text-4xl text-ink sm:text-5xl">
                Get a personalised plan for your business
              </h2>
              <p className="mt-5 text-lg text-muted">
                An engineer replies {site.responseTime} with a route and a written price.
              </p>
            </div>
            <div className="space-y-4">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-cta btn-wa">
                <WhatsAppIcon className="h-5 w-5" /> Prefer WhatsApp? Chat now
              </a>
              <p className="font-mono text-sm text-muted">
                <a href={telHref} className="hover:text-ink">{site.phoneDisplay}</a> ·{" "}
                <a href={`mailto:${site.email}`} className="break-all hover:text-ink">{site.email}</a>
              </p>
            </div>
          </div>
          <div className="p-8 sm:p-12">
            <ContactForm source="landing-dark:inline" submitLabel="Send my enquiry" successHeadingLevel="h3" />
          </div>
        </div>
      </div>
    </section>
  );
}
