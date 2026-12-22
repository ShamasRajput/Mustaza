import { notFound } from "next/navigation";
import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { CtaPanel, PageHero, SectionTitle } from "@/components/pages/PageParts";
import { FaqList } from "@/components/ui/FaqList";
import { OnePageShowcase } from "@/components/landing/OnePageShowcase";
import { FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { serviceBySlug, services } from "@/content/site";
import { pageGallery, pageMedia } from "@/content/media";
import { ScreenGallery } from "@/components/pages/ScreenGallery";
import { FeatureGrid, StepGrid } from "@/components/pages/ItemGrid";
import { splitLead } from "@/lib/text";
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

  const others = detailServices.filter((o) => o.slug !== s.slug);
  const [lead, more] = splitLead(s.overview);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]}
        title={s.h1}
        lead={lead}
        service={s.name}
        intent="service"
        primaryLabel={`Discuss ${s.name}`}
        source={`page:${s.href}`}
        media={pageMedia[s.href]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle title={`What you get with ${s.name}`} lead={more} />
          <FeatureGrid items={s.features} />
        </div>
      </section>

      {s.slug === "accounting-billing" && (
        <section aria-label="Invoice, customer and item on one page" className="bg-bg-alt py-20 sm:py-24">
          <div className="container-x">
            <SectionTitle title="Invoice, customer and item on one page" />
            <div data-reveal="" className="mt-12">
              <OnePageShowcase />
            </div>
          </div>
        </section>
      )}

      {pageGallery[s.href] && (
        <ScreenGallery title={`More of ${s.name}`} items={pageGallery[s.href]} />
      )}

      <section className="bg-bg-alt py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle title="How we set it up" />
          <StepGrid steps={s.process} />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle title="Questions answered" />
            <ContactTrigger intent="general" service={s.name} source={`page:${s.href}:faq`} className="link-underline mt-6 font-semibold text-link">
              Ask an engineer →
            </ContactTrigger>
          </div>
          <FaqList faqs={s.faq} />
        </div>
      </section>

      <nav aria-labelledby="related" className="container-x">
        <h2 id="related" className="text-xl">Related software</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={o.href} className="link-underline font-semibold text-link">{o.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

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
