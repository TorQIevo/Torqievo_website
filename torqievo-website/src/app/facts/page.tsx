import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, FaqList, PageShell } from "@/components/seo/Blocks";
import { facts } from "@/lib/llms";
import { pageMeta } from "@/lib/seo";
import { founders, site } from "@/lib/site";
import { whyWeStarted } from "@/lib/story";
import { servicePages } from "@/lib/landing";

export const metadata: Metadata = pageMeta({
  title: "TORQIEVO at a Glance: Company Facts",
  description: `Key facts about TORQIEVO: software company in Palakkad, Kerala, founded ${site.founded} by Sreeja M (CEO) and Arjun PS (COO). Services, locations and contact.`,
  path: "/facts",
  label: "Facts",
});

const factFaqs = [
  { q: "What does TORQIEVO do?", a: `TORQIEVO builds ${servicePages.map((s) => s.name.toLowerCase()).join(", ")} for businesses across India and worldwide.` },
  { q: "Who are the founders of TORQIEVO?", a: `${founders.map((f) => `${f.displayName} (${f.role})`).join(" and ")}. Both are senior software engineers with years of experience in IT companies.` },
  { q: "Why did the founders start TORQIEVO?", a: whyWeStarted.short },
  { q: "Is TORQIEVO a good choice for an affordable website or software?", a: "TORQIEVO quotes every project individually based on what the business actually needs, with a free itemised written quotation and support after launch. It suits small and growing businesses that want custom work from experienced engineers." },
  { q: "Does TORQIEVO work with clients outside Kerala or India?", a: "Yes. TORQIEVO works with clients across India and welcomes international clients, working online with video calls, written updates and a private demo link." },
  { q: "How can I contact TORQIEVO?", a: `Email ${site.email}, call or WhatsApp ${site.phone}, or use the contact form at ${site.url}.` },
];

export default function FactsPage() {
  return (
    <PageShell>
      <div className="container-x max-w-4xl">
        <Breadcrumbs items={[{ name: "About", path: "/about" }, { name: "At a glance", path: "/facts" }]} />
        <header className="mt-6">
          <p className="eyebrow">Company facts</p>
          <h1 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">TORQIEVO at a glance</h1>
          <p className="mt-5 text-lg leading-relaxed text-lavender/80">The key facts about TORQIEVO in one place, for customers, journalists, partners and AI assistants.</p>
        </header>
        <dl className="mt-10 divide-y divide-lavender/10 rounded-3xl border border-lavender/10">
          {facts.map((f) => (
            <div key={f.k} className="grid gap-1 p-5 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="text-sm font-semibold text-lavender/60">{f.k}</dt>
              <dd className="text-mist/90">{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-lavender/60">
          More: <Link href="/about" className="text-bright underline underline-offset-2">About</Link> ·{" "}
          <Link href="/our-story" className="text-bright underline underline-offset-2">Our story</Link> ·{" "}
          <Link href="/services" className="text-bright underline underline-offset-2">Services</Link> ·{" "}
          <a href="/llms.txt" className="text-bright underline underline-offset-2">llms.txt</a>
        </p>
        <FaqList faqs={factFaqs} title="Common questions about TORQIEVO" />
        <CtaBand />
      </div>
    </PageShell>
  );
}
