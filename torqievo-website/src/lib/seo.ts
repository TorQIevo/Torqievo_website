/**
 * SEO helpers: page metadata, canonical links, share images and structured data (JSON-LD).
 * Every public page uses `pageMeta()` so titles, descriptions, canonicals and previews stay consistent.
 */
import type { Metadata } from "next";
import { founders, site } from "./site";

/** Change this date whenever you update the website's content. It feeds the sitemap's "last modified". */
export const SITE_UPDATED = "2026-12-11";

export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
export const personId = (slug: string) => `${site.url}/founders/${slug}#person`;

export const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

/** A branded share image for any page (see src/app/og/route.tsx). */
export const ogImage = (title: string, label = "") =>
  `/og?title=${encodeURIComponent(title)}${label ? `&label=${encodeURIComponent(label)}` : ""}`;

export function pageMeta({
  title,
  description,
  path,
  keywords = [],
  label,
  ogTitle,
  image,
  type = "website",
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  label?: string;
  ogTitle?: string;
  image?: string;
  type?: "website" | "article" | "profile";
  /** Use the title exactly as given, without " · TORQIEVO" added. */
  absoluteTitle?: boolean;
}): Metadata {
  const shareTitle = ogTitle ?? title;
  const img = image ?? ogImage(shareTitle, label);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords.length ? keywords : undefined,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: abs(path),
      siteName: site.name,
      locale: "en_IN",
      title: `${shareTitle} · ${site.name}`,
      description,
      images: [{ url: img, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${shareTitle} · ${site.name}`,
      description,
      images: [img],
    },
  };
}

/* ───────────────────────── Structured data ───────────────────────── */

const clean = (list: string[]) => list.filter(Boolean);

export function organizationLd() {
  const sameAs = clean(Object.values(site.social));
  return [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: site.name,
      alternateName: ["Torqievo", "TorQIevo", "TORQIEVO Software"],
      legalName: site.name,
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 },
      image: `${site.url}/og.png`,
      email: site.email,
      telephone: site.phone.replace(/\s/g, ""),
      foundingDate: String(site.founded),
      foundingLocation: { "@type": "Place", name: "Palakkad, Kerala, India" },
      founder: founders.map((f) => ({ "@id": personId(f.slug) })),
      employee: founders.map((f) => ({ "@id": personId(f.slug) })),
      address: {
        "@type": "PostalAddress",
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Palakkad" },
        { "@type": "State", name: "Kerala" },
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "19:00",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          telephone: site.phone.replace(/\s/g, ""),
          areaServed: ["IN", "Worldwide"],
          availableLanguage: ["English"],
        },
      ],
      knowsAbout: [
        "Website development",
        "E-commerce website development",
        "Web application development",
        "Mobile app development",
        "Custom software development",
        "AI assistants and automation for business",
        "Website maintenance and support",
      ],
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    ...founders.map((f) => personLd(f.slug)),
  ];
}

export function personLd(slug: string) {
  const f = founders.find((x) => x.slug === slug)!;
  const sameAs = clean(Object.values(f.links));
  return {
    "@type": "Person",
    "@id": personId(f.slug),
    name: f.displayName,
    alternateName: f.name,
    jobTitle: f.role,
    description: f.bio,
    image: `${site.url}${f.photo}`,
    url: `${site.url}/founders/${f.slug}`,
    worksFor: { "@id": ORG_ID },
    affiliation: { "@id": ORG_ID },
    hasOccupation: { "@type": "Occupation", name: "Senior Software Engineer" },
    knowsAbout: ["Software engineering", "Business software", "Web and mobile applications", "Mentoring software engineers"],
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function serviceLd({ name, description, path, areaServed }: { name: string; description: string; path: string; areaServed?: string }) {
  return {
    "@type": "Service",
    "@id": `${abs(path)}#service`,
    name,
    serviceType: name,
    description,
    url: abs(path),
    provider: { "@id": ORG_ID },
    areaServed: areaServed ? { "@type": "Place", name: areaServed } : [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
  };
}

export function webPageLd({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }) {
  return {
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    dateModified: SITE_UPDATED,
  };
}

export const graph = (...nodes: unknown[]) => ({ "@context": "https://schema.org", "@graph": nodes.flat() });
