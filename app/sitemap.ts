import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { SITE_URL, SERVICE_SLUGS } from "@/lib/site";

export const dynamic = "force-static";

// Use the last meaningful edit to each service, never the daily build time.
// Update the date when the page content, structured data or relevant links change.
const serviceUpdates: Partial<Record<(typeof SERVICE_SLUGS)[number], string>> = {
  "seo-aeo-services": "2026-12-25",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const postDate = (p: (typeof posts)[number]) => new Date(p.updated ?? p.date);
  const newest = posts.length ? new Date(Math.max(...posts.map((p) => postDate(p).getTime()))) : undefined;
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    ...SERVICE_SLUGS.map((slug) => ({
      url: `${SITE_URL}/services/${slug}`,
      lastModified: serviceUpdates[slug],
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/blog`, lastModified: newest, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: postDate(p), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/casestudy/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/seo-audit-tool/`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
