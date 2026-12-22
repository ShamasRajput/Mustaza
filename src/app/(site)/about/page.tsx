import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { CtaPanel, PageHero, SectionTitle } from "@/components/pages/PageParts";
import { pageMedia } from "@/content/media";
import { Reveal } from "@/components/ui/Reveal";
import { offices, principles, stack } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { telHref } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "About Mustaza: Software Engineers in Karachi and London",
  description:
    "Mustaza was founded in Karachi to build software that works under real-world conditions, from unstable internet to changing FBR and SRB rules.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        media={pageMedia["/about"]}
        crumbs={[{ label: "About" }]}
        eyebrow="Engineering company"
        title="Software engineers in Karachi and London"
        lead="Mustaza was founded in Karachi with a simple focus: businesses deserve software that works reliably under real-world conditions, from unstable internet to changing tax rules such as FBR and SRB in Pakistan. Today we serve clients worldwide from our offices in Karachi and London."
        intent="demo"
        primaryLabel="Request a live demo"
        source="page:/about"
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Our principles" title="How we work" />
          <ol className="mt-12 border-t-2 border-line-strong">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} className="grid gap-3 border-b border-line py-8 md:grid-cols-[4rem_minmax(0,0.8fr)_minmax(0,1.4fr)] md:gap-8">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="text-muted">{p.desc}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 font-mono text-sm text-muted">Built on {stack.join(" / ")}</p>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Global presence" title="Our offices" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {offices.map((o) => (
              <article key={o.city} className="border border-line bg-bg p-8 sm:p-10">
                <p className="eyebrow">{o.country}</p>
                <h3 className="mt-2 text-4xl">{o.city}</h3>
                <p className="mt-5 text-lg">{o.address}</p>
                {o.phone && (
                  <a href={telHref} className="mt-1 inline-block font-mono text-link">
                    {o.phone}
                  </a>
                )}
                <p className="mt-5 text-muted">{o.note}</p>
              </article>
            ))}
          </div>
          <ContactTrigger intent="callback" source="page:/about:offices" className="btn btn-cta btn-primary mt-10">
            Request a callback
          </ContactTrigger>
        </div>
      </section>

      <CtaPanel
        title="See the software before you decide"
        text="We don't publish client logos without consent. Instead, we'll walk you through a live demo and sandbox workflow in your first consultation."
        intent="demo"
        label="Request a live demo"
        source="page:/about:cta"
      />
    </>
  );
}
