import type { MetadataRoute } from "next";
import { fbrLastUpdated, fbrLastUpdatedISO, posts, services, site, topicPages } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.filter((s) => s.href.startsWith("/services/")).map((s) => s.href),
    ...Object.values(topicPages).map((t) => t.path),
    "/about",
    "/contact",
    "/blog",
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  // Only real "last updated" dates shown on the page; no date is better than a made-up one.
  const lastModified = new Map<string, string>();
  for (const t of Object.values(topicPages)) if (t.updated === fbrLastUpdated) lastModified.set(t.path, fbrLastUpdatedISO);
  for (const p of posts) if (p.publishedISO) lastModified.set(`/blog/${p.slug}`, p.publishedISO);

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    ...(lastModified.has(path) ? { lastModified: lastModified.get(path) } : {}),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/fbr") ? 0.9 : 0.7,
  }));
}
