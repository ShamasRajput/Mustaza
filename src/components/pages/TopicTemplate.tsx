import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { FaqList } from "@/components/ui/FaqList";
import { Reveal } from "@/components/ui/Reveal";
import { FaqJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import type { TopicPage } from "@/content/site";
import { pageGallery, pageMedia } from "@/content/media";
import { ScreenGallery } from "./ScreenGallery";
import { CtaPanel, PageHero, SectionTitle } from "./PageParts";

/** Shared layout for the FBR / SRB / UAE compliance pages. */
export function TopicTemplate({ page }: { page: TopicPage }) {
  const source = `page:${page.path}`;
  return (
    <>
      <PageHero
        crumbs={[{ label: page.eyebrow }]}
        eyebrow={page.eyebrow}
        title={page.h1}
        lead={page.lead}
        service={page.enquiryService}
        source={source}
        media={pageMedia[page.path]}
        meta={
          (page.updated || page.sources) && (
            <>
              {page.updated && <>Last updated: {page.updated}. </>}
              {page.sources && <>Sources: {page.sources}</>}
            </>
          )
        }
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle title={page.highlightsTitle} />
          <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {page.highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 80} className="bg-surface p-7 sm:p-9">
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-xl sm:text-2xl">{h.title}</h3>
                <p className="mt-3 text-muted">{h.desc}</p>
              </Reveal>
            ))}
          </ol>
          <ContactTrigger
            intent="review"
            service={page.enquiryService}
            source={`${source}:highlights`}
            className="btn btn-cta btn-outline mt-10"
          >
            Check what applies to you
          </ContactTrigger>
        </div>
      </section>

      {pageGallery[page.path] && (
        <ScreenGallery eyebrow="See it working" title="Inside Easy Invoicing" items={pageGallery[page.path]} />
      )}

      {page.secondary && (
        <section className="border-y border-line bg-surface py-20 sm:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionTitle title={page.secondary.title} lead={page.secondary.lead} />
            <ul className="border-t-2 border-line-strong">
              {page.secondary.items.map((item) => (
                <li key={item.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] sm:gap-8">
                  <h3 className="text-xl">{item.title}</h3>
                  <p className="text-muted">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {page.process && (
        <section className="py-20 sm:py-24">
          <div className="container-x">
            <SectionTitle eyebrow="How it works" title={`From review to go-live in ${page.process.length} steps`} />
            <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
              {page.process.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-5">
                  <span className="font-mono text-sm text-muted">Step {i + 1}</span>
                  <h3 className="mt-2 text-xl">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-bg-alt py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionTitle eyebrow="FAQs" title="Questions answered" />
            <ContactTrigger intent="general" service={page.enquiryService} source={`${source}:faq`} className="btn btn-cta btn-primary mt-8">
              Ask an engineer
            </ContactTrigger>
          </div>
          <FaqList faqs={page.faq} />
        </div>
      </section>

      {page.notice && (
        <div className="container-x pt-12">
          <p className="border-l-4 border-accent bg-surface p-5 text-sm text-muted">{page.notice}</p>
        </div>
      )}

      <CtaPanel title={page.cta.title} text={page.cta.text} service={page.enquiryService} source={`${source}:cta`} />

      <FaqJsonLd faqs={page.faq} />
      <ServiceJsonLd name={page.h1} description={page.metaDescription} path={page.path} />
    </>
  );
}
