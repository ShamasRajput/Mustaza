import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";

const ogImage = { url: "/og.png", width: 1200, height: 630, alt: site.tagline };

export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "FBR Digital Invoicing, ERP & Billing Software | Mustaza",
    template: "%s | Mustaza",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const siteViewport: Viewport = { themeColor: "#050b22" };

/** Per-page metadata with canonical + OG fields filled consistently. */
export function pageMetadata({
  title,
  description,
  path,
  canonical,
  absoluteTitle,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  canonical?: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: canonical ?? path },
    // A page-level openGraph object replaces the parent's entirely, so the
    // shared fields (image, type, site name) must be repeated here.
    openGraph: { type, siteName: site.name, locale: "en_GB", images: [ogImage], title, description, url: path },
  };
}
