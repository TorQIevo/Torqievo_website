import type { Metadata } from "next";
import { Breadcrumbs, CtaBand, PageShell } from "@/components/seo/Blocks";
import { FounderCard } from "@/components/seo/FounderCard";
import { pageMeta } from "@/lib/seo";
import { founders } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Founders of TORQIEVO: Sreeja M (CEO) & Arjun PS (COO)",
  description:
    "Meet the founders of TORQIEVO: Sreeja M, CEO, and Arjun PS, COO. Senior software engineers who left their IT jobs to build a software company in Palakkad, Kerala.",
  path: "/founders",
  label: "Founders",
  keywords: ["TORQIEVO founders", "Sreeja M TORQIEVO", "Arjun PS TORQIEVO", "TORQIEVO CEO", "TORQIEVO COO"],
});

export default function FoundersPage() {
  return (
    <PageShell>
      <div className="container-x">
        <Breadcrumbs items={[{ name: "About", path: "/about" }, { name: "Founders", path: "/founders" }]} />
        <header className="mt-6 max-w-3xl">
          <p className="eyebrow">Leadership</p>
          <h1 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">Meet the founders</h1>
          <p className="mt-5 text-lg leading-relaxed text-lavender/80">
            TORQIEVO is led by its two co-founders, both senior software engineers with years of experience in IT companies. You&apos;ll talk to
            them directly about your project.
          </p>
        </header>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {founders.map((f, i) => (
            <FounderCard key={f.slug} f={f} priority={i === 0} />
          ))}
        </div>
        <CtaBand title="Talk to the founders about your project." />
      </div>
    </PageShell>
  );
}
