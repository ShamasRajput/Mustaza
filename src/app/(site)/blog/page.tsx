import Link from "next/link";
import { CtaPanel, PageHero } from "@/components/pages/PageParts";
import { pageMedia } from "@/content/media";
import { posts, readTime } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Guides on FBR Digital Invoicing, SRB and ERP",
  description:
    "Practical guides from Mustaza engineers on FBR digital invoicing, SRB invoicing in Sindh and moving from spreadsheets to ERPNext.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        media={pageMedia["/blog"]}
        crumbs={[{ label: "Guides" }]}
        title="Regulatory and software guides"
        lead="Practical notes from our engineers on digital invoicing, ERP and tax automation."
        intent="general"
        primaryLabel="Ask an engineer"
        source="page:/blog"
      />
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <ul className="divide-y divide-line">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block max-w-3xl py-9">
                  <span className="block font-display text-2xl font-semibold group-hover:text-accent">{p.title}</span>
                  <span className="mt-2 block text-muted">{p.excerpt}</span>
                  <span className="mt-3 block text-sm text-muted">
                    {p.published} · {readTime(p)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaPanel
        title="Rather talk it through?"
        text="Our engineers answer FBR, SRB and ERP questions every day. Tell us about your setup."
        intent="general"
        label="Ask your question"
        source="page:/blog:cta"
      />
    </>
  );
}
