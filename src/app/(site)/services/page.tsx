import Link from "next/link";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { CtaPanel, PageHero } from "@/components/pages/PageParts";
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
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 80} className="flex flex-col bg-surface p-8 sm:p-10">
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
            ))}
          </ul>
        </div>
      </section>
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
