import type { MetadataRoute } from "next";
import { posts, services, site, topicPages } from "@/content/site";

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
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/fbr") ? 0.9 : 0.7,
  }));
}
