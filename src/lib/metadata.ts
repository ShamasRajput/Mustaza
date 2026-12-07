import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";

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
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.tagline }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const lightViewport: Viewport = { themeColor: "#f6f5f1" };
export const darkViewport: Viewport = { themeColor: "#050b22" };

/** Per-page metadata with canonical + OG fields filled consistently. */
export function pageMetadata({
  title,
  description,
  path,
  canonical,
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  canonical?: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: { title, description, url: path },
  };
}
