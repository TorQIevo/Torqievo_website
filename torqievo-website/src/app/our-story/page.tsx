import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, LinkCards, PageShell } from "@/components/seo/Blocks";
import { FounderCard } from "@/components/seo/FounderCard";
import { JsonLd } from "@/components/JsonLd";
import { graph, pageMeta, webPageLd } from "@/lib/seo";
import { founders } from "@/lib/site";
import { timeline, whyWeStarted } from "@/lib/story";

const description =
  "How senior software engineers Sreeja M and Arjun PS left their IT jobs to found TORQIEVO in Palakkad, Kerala, and build what real businesses need.";

export const metadata: Metadata = pageMeta({
  title: "Our Story: From Senior Engineers to Founders",
  description,
  path: "/our-story",
  label: "Our story",
  ogTitle: "From senior software engineers to founders of TORQIEVO",
  type: "article",
  keywords: ["TORQIEVO story", "why TORQIEVO was founded", "software engineers quit jobs to start company Kerala", "Palakkad startup story"],
});

export default function OurStoryPage() {
  return (
    <PageShell>
      <div className="container-x max-w-5xl">
        <Breadcrumbs items={[{ name: "About", path: "/about" }, { name: "Our story", path: "/our-story" }]} />
        <JsonLd data={graph(webPageLd({ path: "/our-story", name: "The TORQIEVO story", description }))} />

        <header className="mt-6 max-w-3xl">
          <p className="eyebrow">Our story</p>
          <h1 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
            We left our jobs to build what <span className="text-gradient">real businesses</span> need.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-lavender/80">{whyWeStarted.short}</p>
        </header>

        {/* Timeline */}
        <section aria-label="Timeline" className="mt-16">
          <ol className="relative border-l border-lavender/15 pl-6 sm:pl-10">
            {timeline.map((t) => (
              <li key={t.title} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[31px] top-1 grid size-4 place-items-center rounded-full bg-royal ring-4 ring-midnight sm:-left-[47px]" aria-hidden />
                <p className="eyebrow">{t.when}</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">{t.title}</h2>
                <p className="mt-2 max-w-2xl leading-relaxed text-lavender/75">{t.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* In our words */}
        <section className="mt-20 space-y-5 text-[1.05rem] leading-relaxed text-lavender/80">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">In our own words</h2>
          {whyWeStarted.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <blockquote className="rounded-3xl border-l-4 border-bright bg-white/[0.03] p-6 font-display text-xl font-medium leading-snug text-white">
            &ldquo;{founders[0].quote}&rdquo;
            <footer className="mt-3 font-sans text-sm font-normal text-lavender/70">{founders[0].displayName}, {founders[0].role}</footer>
          </blockquote>
        </section>

        <section className="mt-16 grid gap-5 sm:grid-cols-2">
          {founders.map((f) => (
            <FounderCard key={f.slug} f={f} />
          ))}
        </section>

        <LinkCards
          title="Keep reading"
          links={[
            { href: "/about", label: "About TORQIEVO", note: "Mission, values and how we work" },
            { href: "/services", label: "What we build", note: "Websites, apps and software" },
            { href: "/locations/palakkad", label: "Based in Palakkad", note: "Working across India and worldwide" },
          ]}
        />
        <CtaBand title="Let's build something real together." />
      </div>
    </PageShell>
  );
}
