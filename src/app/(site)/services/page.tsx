import Link from "next/link";
import { CtaPanel, PageHero } from "@/components/pages/PageParts";
import { pageMedia, photos } from "@/content/media";
import { MediaBox } from "@/components/visuals/MediaBox";
import { PhotoBand } from "@/components/visuals/PhotoBand";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Software Services: ERPNext, Billing, HR, FBR & SRB",
  description:
    "ERPNext, Easy Invoicing, HR and payroll, SRB integration, UAE e-invoicing and custom software from Mustaza, each connected to FBR, SRB or the UAE FTA.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        media={pageMedia["/services"]}
        crumbs={[{ label: "Services" }]}
        title="Everything you need to run your business and stay compliant"
        lead="ERP, billing, payroll and custom software, connected to FBR, SRB and UAE tax systems."
        intent="general"
        primaryLabel="Get a recommendation"
        source="page:/services"
      />
      <section className="pb-20 pt-8 sm:pb-24">
        <div className="container-x">
          <ul className="grid gap-x-12 gap-y-16 md:grid-cols-2">
            {services.map((s, i) => {
              const media = pageMedia[s.href];
              return (
                <Reveal as="li" key={s.slug} delay={(i % 2) * 80}>
                  {media && (
                    <Link href={s.href} tabIndex={-1} aria-hidden="true" className="group mb-6 block overflow-hidden rounded-[20px]">
                      <MediaBox
                        media={media}
                        alt=""
                        sizes="(min-width: 768px) 50vw, 100vw"
                        imageClassName="transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}
                  <h2 className="text-2xl">{s.title}</h2>
                  <p className="mt-2 text-muted">{s.summary}</p>
                  <Link href={s.href} className="link-underline mt-4 inline-block font-semibold text-link">
                    See details<span className="sr-only"> about {s.name}</span> <span aria-hidden="true">→</span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
      <PhotoBand image={photos.trainingSession} position="60% 40%" labelledBy="training-title" className="py-24 sm:py-36">
        <div className="container-x">
          <div className="max-w-xl">
            <h2 data-reveal="" id="training-title" className="text-3xl text-white sm:text-4xl">
              Trained in Urdu and English.
            </h2>
            <p data-reveal="" className="mt-5 text-lg text-white/80">
              On site in Karachi, remote anywhere. Your team is ready on day one.
            </p>
          </div>
        </div>
      </PhotoBand>
      <CtaPanel
        title="Not sure where to start?"
        text="Tell us how you bill today. We'll recommend Easy Invoicing, ERPNext or a connector for your existing software, with a free 30-day trial."
        intent="trial"
        label="Start a free trial"
        source="page:/services:cta"
      />
    </>
  );
}
