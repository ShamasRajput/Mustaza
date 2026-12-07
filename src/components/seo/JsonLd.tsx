import { offices, site, type Faq } from "@/content/site";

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
        provider: { "@type": "Organization", name: site.legalName, url: site.url },
        areaServed: ["PK", "AE", "GB"],
      }}
    />
  );
}

export function ArticleJsonLd({ title, description, path }: { title: string; description: string; path: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        url: `${site.url}${path}`,
        author: { "@type": "Organization", name: "Mustaza Engineering Team" },
        publisher: { "@type": "Organization", name: site.legalName },
      }}
    />
  );
}
