import type { MetadataRoute } from "next";
import { site, founders } from "@/lib/site";
import { plans } from "@/lib/plans";
import { industryPages, locationPages, servicePages } from "@/lib/landing";
import { guides } from "@/lib/guides";
import { SITE_UPDATED } from "@/lib/seo";

/** Every public page, for Google, Bing and AI crawlers. Update SITE_UPDATED in src/lib/seo.ts when content changes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${SITE_UPDATED}T00:00:00Z`);
  const e = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly", extra: Partial<MetadataRoute.Sitemap[number]> = {}) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...extra,
  });
  return [
    e("", 1, "weekly", { images: [`${site.url}/og.png`] }),
    e("/about", 0.9, "monthly", { images: founders.map((f) => `${site.url}${f.photo}`) }),
    e("/our-story", 0.8),
    e("/founders", 0.7),
    ...founders.map((f) => e(`/founders/${f.slug}`, 0.7, "monthly", { images: [`${site.url}${f.photo}`] })),
    e("/facts", 0.6),
    e("/services", 0.9, "weekly"),
    ...servicePages.map((p) => e(`/services/${p.slug}`, 0.9)),
    e("/industries", 0.8),
    ...industryPages.map((p) => e(`/industries/${p.slug}`, 0.8)),
    e("/locations", 0.8),
    ...locationPages.map((p) => e(`/locations/${p.slug}`, p.slug === "palakkad" ? 0.9 : 0.8)),
    ...plans.map((p) => e(`/pricing/${p.slug}`, 0.7)),
    e("/guides", 0.6, "weekly"),
    ...guides.map((g) => e(`/guides/${g.slug}`, 0.6, "monthly", { lastModified: new Date(`${g.updated}T00:00:00Z`) })),
    e("/terms", 0.3, "yearly"),
    e("/privacy", 0.3, "yearly"),
    e("/refund-policy", 0.3, "yearly"),
    e("/cancel-project", 0.2, "yearly"),
  ];
}
