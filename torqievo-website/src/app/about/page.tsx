import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, FaqList, LinkCards, PageShell } from "@/components/seo/Blocks";
import { FounderCard } from "@/components/seo/FounderCard";
import { JsonLd } from "@/components/JsonLd";
import { ProductHuntBadge } from "@/components/ProductHuntBadge";
import { Symbol } from "@/components/Symbol";
import { graph, pageMeta, webPageLd } from "@/lib/seo";
import { founders, site } from "@/lib/site";
import { howWeWork, whyWeStarted } from "@/lib/story";
import { servicePages } from "@/lib/landing";

const description =
  "TORQIEVO is a software company in Palakkad, Kerala, founded by senior software engineers Sreeja M (CEO) and Arjun PS (COO). Read why we started and how we work.";

export const metadata: Metadata = pageMeta({
  title: "About TORQIEVO: Our Story, Founders & Mission",
  description,
  path: "/about",
  label: "About us",
  ogTitle: "Founded by senior software engineers, built for real businesses",
  keywords: ["about TORQIEVO", "TORQIEVO founders", "who founded TORQIEVO", "Sreeja M", "Arjun PS", "software startup Palakkad"],
});

const aboutFaqs = [
  { q: "What is TORQIEVO?", a: `TORQIEVO is a software company based in Palakkad, Kerala, India. We build e-commerce websites, web applications, mobile apps, business websites, custom software and AI-powered tools for businesses across India and worldwide. Our tagline is "${site.tagline}"` },
  { q: "Who founded TORQIEVO?", a: "TORQIEVO was founded by Sreeja M (Chief Executive Officer) and Arjun PS (Chief Operating Officer), two senior software engineers with years of experience building and scaling software for businesses in IT companies." },
  { q: "Why was TORQIEVO started?", a: whyWeStarted.short },
  { q: "Where is TORQIEVO based?", a: `In Palakkad, Kerala, India (PIN ${site.address.postalCode}). We work with clients in person around Palakkad and online across India and overseas.` },
  { q: "When was TORQIEVO founded?", a: `TORQIEVO was founded in ${site.founded} in Palakkad, Kerala.` },
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className="container-x">
        <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
        <JsonLd data={graph(webPageLd({ path: "/about", name: "About TORQIEVO", description, type: "AboutPage" }))} />

        <header className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow">About TORQIEVO</p>
            <h1 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Two senior engineers. <span className="text-gradient">One promise</span> to real businesses.
            </h1>
          </div>
          <p className="text-lg leading-relaxed text-lavender/80">
            TORQIEVO is a software company in Palakkad, Kerala, founded in {site.founded} by {founders[0].displayName} and {founders[1].displayName}.
            We build websites, online stores, mobile apps, custom software and AI-powered tools that solve real problems for businesses in
            India and around the world.
          </p>
        </header>

        {/* Founders */}
        <section aria-labelledby="founders-title" className="mt-14">
          <h2 id="founders-title" className="sr-only">The founders</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {founders.map((f, i) => (
              <FounderCard key={f.slug} f={f} priority={i === 0} />
            ))}
          </div>
        </section>

        {/* Why */}
        <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Why we built TORQIEVO</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">{whyWeStarted.headline}</h2>
            <Link href="/our-story" className="btn btn-ghost mt-6">See our journey</Link>
          </div>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-lavender/80">
            {whyWeStarted.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "font-display text-xl font-medium leading-snug text-white" : undefined}>{p}</p>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section className="mt-20 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-mist p-6 text-midnight sm:p-8">
            <p className="eyebrow !text-royal">Our mission</p>
            <p className="mt-3 font-display text-xl font-medium leading-snug">
              To give every business, big or small, software that solves its real problems and helps it grow, from Palakkad to anywhere in the world.
            </p>
          </div>
          <div className="rounded-3xl border border-lavender/10 bg-white/[0.03] p-6 sm:p-8">
            <p className="eyebrow">Our vision</p>
            <p className="mt-3 font-display text-xl font-medium leading-snug text-white">
              A software company known for care, honesty and engineering quality, where people love to work and clients love to return.
            </p>
          </div>
        </section>

        {/* Beliefs */}
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">What we believe</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyWeStarted.believe.map((b, i) => (
              <li key={b.title} className="rounded-3xl border border-lavender/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6">
                <span className="font-display text-sm font-semibold text-bright">0{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lavender/70">{b.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* How we work */}
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">How we work</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {howWeWork.map((s, i) => (
              <li key={s.title} className="rounded-2xl bg-white/[0.03] p-5">
                <span className="font-display text-sm font-semibold text-bright">0{i + 1}</span>
                <p className="mt-1 font-semibold text-white">{s.title}</p>
                <p className="mt-1 text-sm text-lavender/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* The mark */}
        <section className="mt-20 grid items-center gap-8 rounded-[2rem] bg-gradient-to-br from-deep to-midnight p-6 sm:grid-cols-[auto_1fr] sm:p-10">
          <div className="mx-auto grid size-32 place-items-center rounded-3xl bg-white/[0.04] sm:size-40">
            <Symbol className="size-20 sm:size-24" />
          </div>
          <div>
            <p className="eyebrow">The name</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">TORQ · QI · EVO</h2>
            <p className="mt-3 leading-relaxed text-lavender/75">
              <span className="text-white">TORQ</span> is the force behind the work, <span className="text-bright">QI</span> is the energy we bring to it, and{" "}
              <span className="text-white">EVO</span> is the evolution that follows. Our symbol is an iris opening into a shield: a new idea coming into focus,
              protected by solid engineering, with your business rising.
            </p>
            <div className="mt-5"><ProductHuntBadge /></div>
          </div>
        </section>

        <FaqList faqs={aboutFaqs} title="About TORQIEVO: quick answers" />

        <LinkCards
          eyebrow="Explore"
          title="What we build"
          links={servicePages.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))}
        />
        <LinkCards
          title="Learn more about us"
          links={[
            { href: "/our-story", label: "Our story", note: "From senior engineers to founders" },
            ...founders.map((f) => ({ href: `/founders/${f.slug}`, label: f.displayName, note: `${f.role}` })),
            { href: "/facts", label: "TORQIEVO at a glance", note: "Key facts in one place" },
            { href: "/guides", label: "Guides", note: "Helpful articles for business owners" },
          ]}
        />

        <CtaBand />
      </div>
    </PageShell>
  );
}
