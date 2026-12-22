import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppIcon } from "@/components/icons";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { ConsolePanel } from "@/components/visuals/ConsolePanel";
import { TransmissionLog } from "@/components/visuals/TransmissionLog";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import { JurisdictionSwitcher } from "./JurisdictionSwitcher";
import { ServiceExplorer } from "./ServiceExplorer";
import { OnePageShowcase } from "@/components/landing/OnePageShowcase";
import { facts, landingFaqs, landingReasons, services, site } from "@/content/site";
import { mailHref, telHref, whatsappUrl } from "@/lib/whatsapp";

/** Questions shown above the form; the FAQ structured data must match them. */
const homeFaqs = landingFaqs.slice(0, 3);

/**
 * Home page: six sections, one job each. Hero, who you report to, the
 * software, a product demo, why Mustaza, and questions + enquiry form.
 * One heading size, one spacing step and at most one button per section.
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
      <DemoSection />
      <WhySection />
      <ContactSection />
      <FaqJsonLd faqs={homeFaqs} />
    </>
  );
}

const SECTION = "py-20 sm:py-28";
const HEADING = "max-w-3xl text-3xl text-ink sm:text-5xl";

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
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.03em] text-highlight">FBR · SRB · UAE FTA</p>
          <h1
            id="hero-title"
            className="mt-[clamp(0.75rem,2.5svh,1.5rem)] text-[clamp(2rem,5.6svh,2.4rem)] leading-[1.08] text-white sm:text-[clamp(2.4rem,6svh,3.4rem)] lg:text-[clamp(2.6rem,6.4svh,3.9rem)]"
          >
            <span className="rise block [--d:80ms] sm:whitespace-nowrap">Bill at full speed.</span>
            <span className="rise mt-1 block [--d:180ms] sm:whitespace-nowrap"><span className="text-sheen text-highlight">Stay tax&#8209;ready.</span></span>
          </h1>
          <p className="rise mt-[clamp(0.75rem,3svh,1.75rem)] max-w-[34rem] text-base leading-relaxed text-muted [--d:280ms] sm:text-lg lg:text-xl">
            Billing and ERP software that reports every invoice to FBR, SRB or the UAE FTA.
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
        <dl className="container-x grid grid-cols-3 gap-4 pb-[clamp(1.25rem,4.5svh,4rem)] pt-2 sm:gap-8">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs text-muted sm:text-sm">{f.label}</dt>
              <dd className="mt-1 font-display text-base font-semibold tracking-tight text-white sm:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------- Who do you report to? ---------------- */

function JurisdictionSection() {
  return (
    <section id="compliance" aria-labelledby="jur-title" className={`bg-bg-alt ${SECTION}`}>
      <div className="container-x">
        <h2 data-reveal="" id="jur-title" className={HEADING}>
          Three tax authorities. One setup.
        </h2>
        <div data-reveal="" className="mt-12">
          <JurisdictionSwitcher />
        </div>
        <p className="mt-10 text-sm text-muted">Not sure which applies?{" "}
          <Link href="/fbr-srb" className="link-underline font-semibold text-link">Compare FBR and SRB</Link>, and confirm
          with your tax adviser.
        </p>
      </div>
    </section>
  );
}

/* ---------------- The software ---------------- */

function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className={`section-light ${SECTION}`}>
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 data-reveal="" id="services-title" className={HEADING}>
            Pick where you are. We&apos;ll take it from there.
          </h2>
          <Link href="/services" className="link-underline self-start whitespace-nowrap font-semibold text-link lg:self-auto">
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

function DemoSection() {
  return (
    <section id="one-page" aria-labelledby="onepage-title" className={SECTION}>
      <div className="container-x">
        <h2 data-reveal="" id="onepage-title" className={HEADING}>
          One page. No screen-hopping.
        </h2>
        <p data-reveal="" className="mt-5 text-lg text-muted">
          Add a new customer or item without leaving the invoice.
        </p>
        <div data-reveal="" className="mt-12">
          <OnePageShowcase titlesOnly />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Mustaza ---------------- */

function WhySection() {
  return (
    <section id="about" aria-labelledby="why-title" className={`section-light ${SECTION}`}>
      <div className="container-x">
        <h2 data-reveal="" id="why-title" className={HEADING}>
          Engineers who pick up the phone.
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {landingReasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 90}>
              <h3 className="text-xl text-ink sm:text-2xl">{r.title}</h3>
              <p className="mt-2 text-muted">{r.desc}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-12 text-muted">
          We keep client names confidential.{" "}
          <ContactTrigger intent="demo" source="why" className="link-underline font-semibold text-link">
            Ask for a live demo instead
          </ContactTrigger>
        </p>
      </div>
    </section>
  );
}

/* ---------------- Questions, then the enquiry form ---------------- */

function ContactSection() {
  return (
    <section id="contact" aria-labelledby="final-title" className={SECTION}>
      <div className="container-x">
        <div id="faq" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <h2 data-reveal="" className={HEADING}>
            Before you ask
          </h2>
          <FaqList faqs={homeFaqs} />
        </div>

        <div data-reveal="" className="mt-20 grid gap-10 rounded-[24px] bg-surface p-6 sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h2 id="final-title" className="text-3xl text-ink sm:text-4xl">
              Get a plan for your business
            </h2>
            <p className="mt-4 text-lg text-muted">
              An engineer replies {site.responseTime} with a written price.
            </p>
            <ul className="mt-6 space-y-2 text-muted">
              <li>
                <a href={telHref} className="hover:text-ink">{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={mailHref} className="break-all hover:text-ink">{site.email}</a>
              </li>
            </ul>
          </div>
          <ContactForm source="landing-dark:inline" submitLabel="Send my enquiry" successHeadingLevel="h3" />
        </div>
      </div>
    </section>
  );
}
