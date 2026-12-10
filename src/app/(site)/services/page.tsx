import Image from "next/image";
import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { CtaPanel, PageHero } from "@/components/pages/PageParts";
import { pageMedia, photos } from "@/content/media";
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
        eyebrow="Software solutions"
        title="Everything you need to run your business and stay compliant"
        lead="Built for enterprise control, fast counter billing and workforce payroll, with integration into FBR, SRB and UAE tax systems."
        intent="general"
        primaryLabel="Get a recommendation"
        source="page:/services"
      />
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {services.map((s, i) => {
              const media = pageMedia[s.href];
              return (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 80} className="flex flex-col bg-surface p-8 sm:p-10">
                {media && (
                  <Link
                    href={s.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group relative -mx-8 -mt-8 mb-8 block overflow-hidden sm:-mx-10 sm:-mt-10"
                  >
                    {media.kind === "photo" ? (
                      <>
                        <Image
                          src={media.image}
                          alt=""
                          sizes="(min-width: 768px) 50vw, 100vw"
                          quality={85}
                          placeholder="blur"
                          className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(12,23,57,0.6))]" />
                      </>
                    ) : (
                      // Product mockups and screenshots are shown whole, never cropped.
                      <span className="flex aspect-[16/9] items-center justify-center bg-[radial-gradient(80%_80%_at_50%_30%,rgba(61,107,255,0.18),transparent_70%),#081232] p-5 sm:p-7">
                        <Image
                          src={media.image}
                          alt=""
                          sizes="(min-width: 768px) 45vw, 90vw"
                          quality={95}
                          placeholder="blur"
                          className="max-h-full w-auto max-w-full rounded-[10px] object-contain shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition-transform duration-700 group-hover:scale-[1.02]"
                        />
                      </span>
                    )}
                  </Link>
                )}
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm text-muted">0{i + 1}</span>
                  <span className="eyebrow">{s.badge}</span>
                </div>
                <h2 className="mt-6 text-3xl">
                  <Link href={s.href} className="link-underline">
                    {s.title}
                  </Link>
                </h2>
                <p className="mt-4 flex-1 text-muted">{s.summary}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link href={s.href} className="btn btn-outline">
                    Explore {s.name}
                  </Link>
                  <ContactTrigger service={s.name} source={`page:/services:${s.slug}`} className="link-underline font-semibold text-link">
                    Ask about this →
                  </ContactTrigger>
                </div>
              </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
      <PhotoBand image={photos.trainingSession} position="60% 40%" labelledBy="training-title" className="py-24 sm:py-36">
        <div className="container-x">
          <div className="max-w-xl">
            <p className="eyebrow">Set up for you</p>
            <h2 data-reveal="" id="training-title" className="mt-4 text-4xl text-white sm:text-5xl">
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
