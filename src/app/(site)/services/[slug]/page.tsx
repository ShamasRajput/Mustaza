import { notFound } from "next/navigation";
import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { CtaPanel, PageHero, SectionTitle } from "@/components/pages/PageParts";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { OnePageShowcase } from "@/components/landing/OnePageShowcase";
import { FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { serviceBySlug, services } from "@/content/site";
import { pageGallery, pageMedia, processMedia } from "@/content/media";
import { ScreenGallery } from "@/components/pages/ScreenGallery";
import { HeroMedia } from "@/components/pages/HeroMedia";
import { pageMetadata } from "@/lib/metadata";

// UAE e-invoicing has its own page at /dubai-e-invoicing (see redirects).
const detailServices = services.filter((s) => s.href.startsWith("/services/"));

export function generateStaticParams() {
  return detailServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle ?? s.h1, description: s.metaDescription ?? s.summary, path: s.href });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s || !s.href.startsWith("/services/")) notFound();

  const others = detailServices.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]}
        eyebrow={s.badge}
        title={s.h1}
        lead={s.overview}
        service={s.name}
        intent="service"
        primaryLabel={`Discuss ${s.name}`}
        source={`page:${s.href}`}
        media={pageMedia[s.href]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow="What's included" title={`What you get with ${s.name}`} />
          <ul className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            {s.features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 2) * 80} className="bg-surface p-7 sm:p-9">
                <h3 className="text-xl sm:text-2xl">{f.title}</h3>
                <p className="mt-3 text-muted">{f.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {s.slug === "accounting-billing" && (
        <section aria-label="Invoice, customer and item on one page" className="border-t border-line py-20 sm:py-24">
          <div className="container-x">
            <SectionTitle eyebrow="See it" title="Invoice, customer and item on one page" />
            <div data-reveal="" className="mt-12">
              <OnePageShowcase />
            </div>
          </div>
        </section>
      )}

      {pageGallery[s.href] && (
        <ScreenGallery eyebrow="Inside the software" title={`More of ${s.name}`} items={pageGallery[s.href]} />
      )}

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle eyebrow="How we deliver" title="Our process" />
            <ContactTrigger intent="trial" service={s.name} source={`page:${s.href}:process`} className="btn btn-cta btn-primary mt-8">
              Start a free 30-day trial
            </ContactTrigger>
            {processMedia[s.slug] && <HeroMedia media={processMedia[s.slug]} className="mt-10" />}
          </div>
          <ol className="border-t-2 border-line-strong">
            {s.process.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-6">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <div>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-1 text-muted">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle eyebrow="FAQs" title="Questions answered" />
            <ContactTrigger intent="general" service={s.name} source={`page:${s.href}:faq`} className="btn btn-cta btn-outline mt-8">
              Ask an engineer
            </ContactTrigger>
          </div>
          <FaqList faqs={s.faq} />
        </div>
      </section>

      <section aria-labelledby="related" className="border-t border-line bg-bg-alt py-16">
        <div className="container-x">
          <h2 id="related" className="eyebrow">Related software</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={o.href} className="group block border-t-2 border-ink pt-4">
                  <span className="font-display text-xl font-bold group-hover:text-accent">{o.name} →</span>
                  <span className="mt-2 block text-sm text-muted">{o.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaPanel
        title={`Let's discuss your ${s.name} requirements`}
        text="Tell us a little about your business. We reply within one working day with a clear plan and a written price."
        service={s.name}
        intent="service"
        label="Talk to our team"
        source={`page:${s.href}:cta`}
      />

      <FaqJsonLd faqs={s.faq} />
      <ServiceJsonLd name={s.h1} description={s.summary} path={s.href} />
    </>
  );
}
