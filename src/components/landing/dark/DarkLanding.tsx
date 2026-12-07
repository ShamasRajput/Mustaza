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
import {
  facts,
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
      <JurisdictionSection />
      <ServicesSection />
      <BenefitsSection />
      <ProcessSection />
      <TrustSection />
      <FAQSection />
      <FinalConversion />
      <FaqJsonLd faqs={landingFaqs} />
    </>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p data-reveal="" className="text-[0.8rem] font-semibold uppercase tracking-[0.03em] text-highlight">{children}</p>;
}

/* ---------------- Attention ---------------- */

function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 78% 35%, rgba(61,107,255,0.16), transparent 65%), radial-gradient(35% 30% at 78% 70%, rgba(79,123,255,0.07), transparent 70%), linear-gradient(180deg, #050b22 0%, #06102c 100%)",
        }}
      />

      <div className="container-x relative grid grid-cols-1 items-end gap-12 pt-12 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8 lg:pt-14">
        <div className="pb-4 lg:pb-24">
          <Kicker>FBR · SRB · UAE FTA — Karachi &amp; London</Kicker>
          <h1 id="hero-title" className="mt-6 text-[2.4rem] leading-[1.08] text-white sm:text-[3.4rem] lg:text-[3.9rem]">
            <span className="rise block [--d:80ms] sm:whitespace-nowrap">Bill at full speed.</span>
            <span className="rise mt-1 block [--d:180ms] sm:whitespace-nowrap"><span className="text-sheen text-highlight">Stay tax&#8209;ready.</span></span>
          </h1>
          <p className="rise mt-7 max-w-[34rem] text-lg leading-relaxed text-muted [--d:280ms] sm:text-xl">
            Accounting, billing, ERP and HR software that reports every invoice to FBR, SRB or the UAE FTA as you
            sell. Set up for you, trained in Urdu and English, supported on WhatsApp.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 [--d:380ms] sm:flex-row">
            <ContactTrigger intent="review" source="hero-dark" className="btn btn-primary text-base">
              Get a free compliance review <span className="arrow" aria-hidden="true">→</span>
            </ContactTrigger>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp text-base">
              <WhatsAppIcon className="h-5 w-5 text-[#25d366]" /> Ask an expert on WhatsApp
            </a>
          </div>
          <p className="rise mt-6 text-sm text-muted [--d:460ms]">
            Prefer to try it first?{" "}
            <ContactTrigger intent="trial" source="hero-dark-trial" className="link-underline font-semibold text-ink">
              Start a 30-day free trial
            </ContactTrigger>
          </p>
        </div>

        <ConsolePanel className="panel-in mx-auto aspect-[5/6] w-full max-w-[440px] [--d:250ms] lg:mb-6 lg:mr-0">
          <TransmissionLog />
        </ConsolePanel>
      </div>

      {/* horizon: the wave from the Mustaza mark */}
      <div aria-hidden="true" className="relative -mt-6 h-20 sm:-mt-16 sm:h-28">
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
        <dl className="container-x grid grid-cols-2 gap-y-8 pb-14 pt-4 lg:grid-cols-4 lg:pb-16">
          {facts.map((f, i) => (
            <div key={f.label} data-reveal="" style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties} className={`pr-4 ${i % 2 === 1 ? "border-l border-line pl-5 lg:pl-8" : ""} ${i === 2 ? "lg:border-l lg:border-line lg:pl-8" : ""}`}>
              <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.03em] text-highlight">{f.label}</dt>
              <dd className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">{f.value}</dd>
              <dd className="mt-1 text-sm text-muted">{f.detail}</dd>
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
            One business, up to three tax authorities. We connect all of them.
          </h2>
        </div>
        <div data-reveal="" className="mt-14">
          <JurisdictionSwitcher />
        </div>
        <p className="mt-12 max-w-3xl font-mono text-xs leading-relaxed text-muted">
          Pakistan sources: {fbrSources} Rules change through official notifications; confirm your liability with
          FBR/SRB or your tax adviser.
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
          Engineers who answer the phone, software that keeps working when the internet doesn&apos;t.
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
          <ContactTrigger intent="callback" source="why-dark" className="btn btn-primary">
            Request a callback
          </ContactTrigger>
          <a href={telHref} className="btn btn-outline">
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
    <section id="process" aria-labelledby="process-title" className="section-light border-y border-line py-20 sm:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Kicker>From review to go-live</Kicker>
          <h2 data-reveal="" id="process-title" className="mt-5 text-4xl text-ink sm:text-5xl">
            Four steps. Usually one day for FBR.
          </h2>
          <p className="mt-6 text-lg text-muted">
            Most businesses are live the same day once FBR credentials are ready. Larger ERPNext projects with
            custom workflows get a written timeline before we start.
          </p>
          <ContactTrigger intent="review" source="process-dark" className="btn btn-primary mt-9">
            Book step one <span className="arrow" aria-hidden="true">→</span>
          </ContactTrigger>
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
            <p className="mt-6 text-lg text-muted">{principles[3].desc}</p>
            <ContactTrigger intent="demo" source="trust-dark" className="btn btn-primary mt-9">
              Request a live demo
            </ContactTrigger>
          </div>
          <div data-reveal="" className="grid gap-px overflow-hidden rounded-brand-lg border border-line bg-line sm:grid-cols-2">
            {offices.map((o) => (
              <div key={o.city} className="bg-surface p-8 transition-colors duration-300 hover:bg-surface-2">
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted">{o.country}</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink">{o.city}</p>
                <p className="mt-4 text-ink">{o.address}</p>
                <p className="mt-3 text-sm text-muted">{o.note}</p>
              </div>
            ))}
            {principles.slice(0, 2).map((p) => (
              <div key={p.title} className="bg-surface p-8 transition-colors duration-300 hover:bg-surface-2">
                <p className="font-display text-xl font-bold text-ink">{p.title}</p>
                <p className="mt-2 text-sm text-muted">{p.desc}</p>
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
          <FaqList faqs={landingFaqs.slice(0, 3)} />
          <FaqList faqs={landingFaqs.slice(3)} className="md:border-t" />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Final conversion: inline form + WhatsApp ---------------- */

function FinalConversion() {
  return (
    <section id="contact" aria-labelledby="final-title" className="relative overflow-hidden pb-24 pt-8 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{ background: "radial-gradient(60% 70% at 50% 100%, rgba(79,123,255,0.10), transparent 70%)" }}
      />
      <div className="container-x relative">
        <div data-reveal="" className="grid overflow-hidden rounded-[28px] border border-line-strong/50 bg-surface lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative flex flex-col justify-between gap-10 border-b border-line p-8 sm:p-12 lg:border-b-0 lg:border-r">
            <div>
              <Kicker>Talk to us</Kicker>
              <h2 data-reveal="" id="final-title" className="mt-5 text-4xl text-ink sm:text-5xl">
                Get a personalised plan for your business
              </h2>
              <p className="mt-5 text-lg text-muted">
                Tell us what you sell and how you bill. An engineer replies {site.responseTime} with the route,
                the timeline and a written price.
              </p>
            </div>
            <div className="space-y-4">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full sm:w-auto">
                <WhatsAppIcon className="h-5 w-5" /> Prefer WhatsApp? Chat now
              </a>
              <p className="font-mono text-sm text-muted">
                <a href={telHref} className="hover:text-ink">{site.phoneDisplay}</a> ·{" "}
                <a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a>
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
