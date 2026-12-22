import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { FaqList } from "@/components/ui/FaqList";
import { FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import type { TopicPage } from "@/content/site";
import { pageGallery, pageMedia } from "@/content/media";
import { splitLead } from "@/lib/text";
import { FeatureGrid, StepGrid } from "./ItemGrid";
import { ScreenGallery } from "./ScreenGallery";
import { CtaPanel, PageHero, SectionTitle } from "./PageParts";

/** Shared layout for the FBR / SRB / UAE compliance pages. */
export function TopicTemplate({ page }: { page: TopicPage }) {
  const source = `page:${page.path}`;
  const [lead, more] = splitLead(page.lead);
  return (
    <>
      <PageHero
        crumbs={[{ label: page.eyebrow }]}
        title={page.h1}
        lead={lead}
        service={page.enquiryService}
        source={source}
        media={pageMedia[page.path]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle title={page.highlightsTitle} lead={more} />
          <FeatureGrid items={page.highlights} />
          <ContactTrigger
            intent="review"
            service={page.enquiryService}
            source={`${source}:highlights`}
            className="link-underline mt-12 font-semibold text-link"
          >
            Check what applies to you →
          </ContactTrigger>
        </div>
      </section>

      {pageGallery[page.path] && (
        <ScreenGallery title="Inside Easy Invoicing" items={pageGallery[page.path]} />
      )}

      {page.secondary && (
        <section className="bg-bg-alt py-20 sm:py-24">
          <div className="container-x">
            <SectionTitle title={page.secondary.title} lead={page.secondary.lead} />
            <FeatureGrid items={page.secondary.items} />
          </div>
        </section>
      )}

      {page.process && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <SectionTitle title={`From review to go-live in ${page.process.length} steps`} />
            <StepGrid steps={page.process} />
          </div>
        </section>
      )}

      <section className="bg-bg-alt py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle title="Questions answered" />
            <ContactTrigger intent="general" service={page.enquiryService} source={`${source}:faq`} className="link-underline mt-6 font-semibold text-link">
              Ask an engineer →
            </ContactTrigger>
          </div>
          <FaqList faqs={page.faq} />
        </div>
      </section>

      {(page.notice || page.updated || page.sources) && (
        <div className="container-x pt-12 text-sm text-muted">
          <div className="max-w-3xl space-y-2">
            {page.notice && <p>{page.notice}</p>}
            {(page.updated || page.sources) && (
              <p>
                {page.updated && <>Last updated: {page.updated}. </>}
                {page.sources && <>Sources: {page.sources}</>}
              </p>
            )}
          </div>
        </div>
      )}

      <CtaPanel title={page.cta.title} text={page.cta.text} service={page.enquiryService} source={`${source}:cta`} />

      <FaqJsonLd faqs={page.faq} />
      <ServiceJsonLd name={page.h1} description={page.metaDescription} path={page.path} />
    </>
  );
}
