import { CtaPanel, PageHero, SectionTitle } from "@/components/pages/PageParts";
import { pageMedia } from "@/content/media";
import { FeatureGrid } from "@/components/pages/ItemGrid";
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
        title="Software engineers in Karachi and London"
        lead="Founded in Karachi to build software that works under real-world conditions, from unstable internet to changing tax rules."
        intent="demo"
        primaryLabel="Request a live demo"
        source="page:/about"
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle title="How we work" lead="We serve clients worldwide from our offices in Karachi and London." />
          <FeatureGrid items={principles} />
          <p className="mt-12 text-sm text-muted">Built on {stack.join(", ")}</p>
        </div>
      </section>

      <section className="bg-bg-alt py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle title="Our offices" />
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {offices.map((o) => (
              <article key={o.city}>
                <h3 className="text-2xl">{o.city}</h3>
                <p className="mt-2">{o.address}, {o.country}</p>
                {o.phone && (
                  <a href={telHref} className="mt-1 inline-block text-link">
                    {o.phone}
                  </a>
                )}
                <p className="mt-3 text-muted">{o.note}</p>
              </article>
            ))}
          </div>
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
