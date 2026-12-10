import { offices, site, type Faq } from "@/content/site";

/** One Organization node, referenced by id from every other block. */
const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": orgId,
        name: site.legalName,
        alternateName: site.name,
        url: site.url,
        logo: `${site.url}/brand/logo-icon.png`,
        email: site.email,
        telephone: site.phoneE164,
        sameAs: Object.values(site.social),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phoneE164,
            contactType: "sales",
            availableLanguage: ["English", "Urdu"],
          },
        ],
        location: offices.map((o) => ({
          "@type": "Place",
          name: `Mustaza ${o.city}`,
          address: {
            "@type": "PostalAddress",
            streetAddress: o.address,
            addressLocality: o.city,
            addressCountry: o.country === "Pakistan" ? "PK" : "GB",
          },
        })),
      }}
    />
  );
}

export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": websiteId,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: "en",
        publisher: { "@id": orgId },
      }}
    />
  );
}

/** Home is always first; the last crumb (the current page) may have no link. */
export function BreadcrumbJsonLd({ items }: { items: { label: string; href?: string }[] }) {
  const crumbs = [{ label: "Home", href: "/" }, ...items].filter((c, i, all) => c.href || i === all.length - 1);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          ...(c.href ? { item: `${site.url}${c.href === "/" ? "/" : c.href}` } : {}),
        })),
      }}
    />
  );
}

export function FaqJsonLd({ faqs }: { faqs: Faq[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

export function ServiceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${site.url}${path}`,
        provider: { "@id": orgId },
        areaServed: ["PK", "AE", "GB"],
      }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  path,
  published,
}: {
  title: string;
  description: string;
  path: string;
  /** ISO date; left out when the exact day is not known */
  published?: string;
}) {
  const url = `${site.url}${path}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: `${site.url}/og.png`,
        inLanguage: "en",
        ...(published ? { datePublished: published, dateModified: published } : {}),
        author: { "@type": "Organization", name: "Mustaza Engineering Team", url: site.url },
        publisher: { "@id": orgId },
        isPartOf: { "@id": websiteId },
      }}
    />
  );
}
