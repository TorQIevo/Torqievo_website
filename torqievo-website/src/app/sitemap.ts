import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { plans } from "@/lib/plans";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...plans.map((p) => ({ url: `${site.url}/pricing/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site.url}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/refund-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/cancel-project`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
