import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactTrigger } from "@/components/contact/ContactTrigger";
import { Breadcrumbs, CtaPanel } from "@/components/pages/PageParts";
import { ArticleJsonLd } from "@/components/seo/JsonLd";
import { posts, readTime } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle ?? post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="py-12 sm:py-16">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Guides", href: "/blog" }, { label: post.category }]} />
          <div className="mx-auto mt-12 max-w-3xl">
            <p className="eyebrow">
              {post.category} · {readTime(post)}
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl">{post.title}</h1>
            <p className="mt-4 font-mono text-sm text-muted">Mustaza Engineering Team · {post.published}</p>
            <div className="mt-10 space-y-6 text-lg leading-relaxed">
              {post.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="mt-12 flex flex-col gap-4 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between">
              <Link href={post.relatedHref} className="link-underline font-semibold text-link">
                {post.relatedLabel} →
              </Link>
              <ContactTrigger intent="general" source={`blog:${post.slug}`} className="btn btn-cta btn-primary">
                Ask an engineer
              </ContactTrigger>
            </div>
          </div>
        </div>
      </article>
      <CtaPanel
        title="Need this set up for your business?"
        text="We connect Easy Invoicing, ERPNext or your existing software to FBR and SRB, often the same day."
        source={`blog:${post.slug}:cta`}
      />
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        published={post.publishedISO}
      />
    </>
  );
}
