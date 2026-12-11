import Link from "next/link";
import { industryPages, locationPages } from "@/lib/landing";
import { guides } from "@/lib/guides";
import { SectionHeading } from "./SectionHeading";

/** Home page hub: links to every industry, location and guide page (helps visitors and search engines). */
export function Explore() {
  const groups = [
    { title: "Industries we serve", all: "/industries", links: industryPages.map((p) => ({ href: `/industries/${p.slug}`, label: p.name })) },
    { title: "Where we work", all: "/locations", links: locationPages.map((p) => ({ href: `/locations/${p.slug}`, label: p.name })) },
    { title: "Guides", all: "/guides", links: guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.title })) },
  ];
  return (
    <section id="explore" className="border-t border-lavender/10 py-20 sm:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Explore"
          title="Built for your business, wherever you are"
          intro="Based in Palakkad, Kerala. Working with businesses across India and around the world."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-lg font-semibold text-white">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-10 items-center rounded-full border border-lavender/15 bg-white/[0.03] px-4 text-sm text-lavender/85 transition-colors hover:border-bright/50 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={g.all} className="mt-4 inline-block text-sm font-semibold text-bright hover:text-white">See all →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
