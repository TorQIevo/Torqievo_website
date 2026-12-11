import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPlan, plans, quoteSteps } from "@/lib/plans";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Story } from "@/components/story/Stories";
import { IconArrow, IconCheck } from "@/components/Icons";
import { GetStartedButton } from "@/components/GetStartedButton";

export function generateStaticParams() {
  return plans.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/pricing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPlan(slug);
  if (!plan) return {};
  return {
    title: `${plan.name}: what's included`,
    description: `${plan.name} package by TORQIEVO, Palakkad: ${plan.tagline} See what's included and get a free, itemised written quotation.`,
    openGraph: { title: `${plan.name} · TORQIEVO`, images: [{ url: `/og?title=${encodeURIComponent(plan.name)}&label=Package`, width: 1200, height: 630 }] },
    alternates: { canonical: `/pricing/${plan.slug}` },
  };
}

type Params = PageProps<"/pricing/[slug]">["params"];

/**
 * The page shell (header + footer) renders instantly. The plan content reads the URL inside a
 * Suspense boundary, as Next.js 16 instant navigation expects. Every plan is prerendered at build time.
 */
export default function PlanPage({ params }: PageProps<"/pricing/[slug]">) {
  return (
    <>
      <Header />
      <Suspense fallback={<PlanSkeleton />}>
        <PlanBody params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

function PlanSkeleton() {
  return (
    <main id="main" className="pb-24 pt-[calc(6rem+env(safe-area-inset-top,0px))] sm:pt-32" aria-busy="true">
      <div className="container-x animate-pulse">
        <div className="h-4 w-48 rounded bg-white/10" />
        <div className="mt-6 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-start gap-4">
            <div className="h-12 w-3/4 rounded-xl bg-white/10" />
            <div className="h-5 w-1/2 rounded bg-white/10" />
            <div className="h-24 rounded-xl bg-white/[0.06]" />
          </div>
          <div className="aspect-[16/10] rounded-[2rem] bg-white/[0.05]" />
        </div>
      </div>
    </main>
  );
}

async function PlanBody({ params }: { params: Params }) {
  const { slug } = await params;
  const plan = getPlan(slug);
  if (!plan) notFound();

  const requestName = plan.category === "Maintenance" ? "Maintenance: Standard" : plan.name;
  const others = plans.filter((p) => p.slug !== plan.slug);

  return (
    <>
      <main id="main" className="pb-24 pt-[calc(6rem+env(safe-area-inset-top,0px))] sm:pt-32">
        <div className="container-x">
          <nav className="text-sm text-lavender/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span>{" "}
            <Link href="/#pricing" className="hover:text-white">Packages</Link> <span aria-hidden>/</span> {plan.name}
          </nav>

          {/* Intro */}
          <div className="mt-6 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow">{plan.category === "Package" ? "Package" : plan.category}</p>
              <h1 className="mt-3 font-display text-[2.3rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">{plan.name.replace("E-commerce", "E\u2011commerce")}</h1>
              <p className="mt-3 font-display text-lg font-medium text-lavender">{plan.tagline}</p>
              <p className="mt-4 leading-relaxed text-lavender/75">{plan.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {plan.bestFor.map((b) => (
                  <span key={b} className="rounded-full border border-lavender/15 bg-white/[0.03] px-3 py-1 text-xs text-lavender/80">{b}</span>
                ))}
              </div>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-lavender/15 bg-white/[0.03] px-4 py-2 text-sm text-lavender/80">
                <span className="size-2 rounded-full bg-green-400" /> {plan.cardNote} · free, no obligation
              </p>
              <div className="mt-7 flex flex-col gap-3 xs:flex-row">
                <GetStartedButton plan={requestName} className="btn btn-primary">Get started</GetStartedButton>
                <a href="#quote" className="btn btn-ghost">How the quotation works</a>
              </div>
            </div>
            <Story story={plan.story} captions={plan.storyCaption} label={`How ${plan.name} works`} />
          </div>

          {/* Details */}
          <div className="mx-auto mt-20 grid max-w-4xl gap-6">
            {plan.sections.map((s) => (
              <Reveal key={s.title}>
                <section className="rounded-3xl border border-lavender/10 bg-white/[0.025] p-6 sm:p-8">
                  <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">{s.title}</h2>
                  {s.intro && <p className="mt-2 text-lavender/70">{s.intro}</p>}
                  <ul className="mt-5 grid gap-3">
                    {s.items.map((it) =>
                      typeof it === "string" ? (
                        <li key={it} className="flex items-start gap-3 text-mist/90">
                          <IconCheck className="mt-0.5 size-5 shrink-0 text-bright" />
                          <span>{it}</span>
                        </li>
                      ) : (
                        <li key={it.label} className="grid gap-1 rounded-2xl bg-midnight/50 p-4 sm:grid-cols-[minmax(0,0.42fr)_1fr] sm:gap-4">
                          <span className="font-semibold text-white">{it.label}</span>
                          <span className="text-lavender/75">{it.detail}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </section>
              </Reveal>
            ))}


            {/* Example */}
            {plan.example && (
              <Reveal>
                <section className="rounded-3xl border border-dashed border-bright/30 bg-royal/[0.07] p-6 sm:p-8">
                  <p className="eyebrow">Worked example</p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-white">{plan.example.title}</h2>
                  <ul className="mt-4 grid gap-2">
                    {plan.example.lines.map((l) => (
                      <li key={l} className="flex items-start gap-3 text-sm text-mist/90">
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-bright" />
                        {l}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-sm text-lavender/60">{plan.example.note}</p>
                </section>
              </Reveal>
            )}

            {/* Quote */}
            <Reveal>
              <section id="quote" className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-bright/40 bg-gradient-to-br from-deep via-[#2a1563] to-royal/60 p-6 shadow-[0_40px_100px_-40px_rgb(106_47_200/0.9)] sm:p-10">
                <p className="eyebrow !text-lavender">Get your quotation</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">Free, itemised and in writing</h2>
                <ol className="mt-6 grid gap-3 sm:grid-cols-2">
                  {quoteSteps.map((q, i) => (
                    <li key={q.title} className="rounded-2xl bg-midnight/40 p-4">
                      <span className="font-display text-sm font-semibold text-lavender">0{i + 1}</span>
                      <p className="mt-1 font-semibold text-white">{q.title}</p>
                      <p className="mt-1 text-sm text-lavender/70">{q.body}</p>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-sm text-lavender/75">
                  Prices, payment schedule and applicable taxes are shared privately in your quotation, agreement and invoice. Third-party costs (hosting, domain, payment gateway, app stores, analytics) are paid directly by you.
                </p>
                <div className="mt-7 flex flex-col gap-3 xs:flex-row">
                  <GetStartedButton plan={requestName} className="btn bg-white !text-midnight hover:bg-mist">
                    Get my free quotation
                  </GetStartedButton>
                  <Link href="/#contact" className="btn btn-ghost !border-white/30">Ask a question</Link>
                </div>
              </section>
            </Reveal>
          </div>

          {/* Other plans */}
          <div className="mx-auto mt-20 max-w-4xl">
            <p className="eyebrow">Explore other packages</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {others.map((o) => (
                <Link key={o.slug} href={`/pricing/${o.slug}`} className="group flex items-center justify-between gap-3 rounded-2xl border border-lavender/10 bg-white/[0.03] p-4 transition-colors hover:border-bright/40">
                  <span>
                    <span className="block font-semibold text-white">{o.name}</span>
                    <span className="block text-sm text-lavender/60">{o.tagline}</span>
                  </span>
                  <IconArrow className="size-5 shrink-0 text-bright transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
