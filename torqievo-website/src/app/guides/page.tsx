import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CtaBand, PageShell } from "@/components/seo/Blocks";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Guides for Business Owners: Websites, Apps & Software",
  description:
    "Plain-language guides from TORQIEVO's founders on websites, online stores, apps and software for small businesses in Kerala and across India.",
  path: "/guides",
  label: "Guides",
});

export default function GuidesPage() {
  return (
    <PageShell>
      <div className="container-x">
        <Breadcrumbs items={[{ name: "Guides", path: "/guides" }]} />
        <header className="mt-6 max-w-3xl">
          <p className="eyebrow">Guides</p>
          <h1 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">Helpful guides for business owners</h1>
          <p className="mt-5 text-lg leading-relaxed text-lavender/80">Honest, practical answers to the questions we hear most, written by our founders.</p>
        </header>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col rounded-3xl border border-lavender/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 transition-colors hover:border-bright/40">
                <span className="text-xs text-lavender/50">{g.readMins} min read</span>
                <h2 className="mt-2 font-display text-xl font-semibold text-white">{g.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-lavender/70">{g.description}</p>
                <span className="mt-4 text-sm font-semibold text-bright group-hover:text-white">Read guide →</span>
              </Link>
            </li>
          ))}
        </ul>
        <CtaBand />
      </div>
    </PageShell>
  );
}
