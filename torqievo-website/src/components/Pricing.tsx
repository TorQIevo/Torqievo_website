"use client";

import Link from "next/link";
import { useState } from "react";
import { maintenanceTiers, packagePlans, quoteSteps } from "@/lib/plans";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { IconArrow, IconCheck } from "./Icons";
import { usePlanRequest } from "./PlanRequest";

const tabs = ["Packages", "Maintenance"] as const;

export function Pricing() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Packages");
  const request = usePlanRequest();

  return (
    <section id="pricing" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-royal/15 blur-[120px]" />
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Packages"
          title={
            <>
              Built for your business. <span className="text-gradient">Quoted just for you.</span>
            </>
          }
          intro="Every business is different, so every quotation is too. Tap View more to see exactly what each package includes, then get a free, itemised quotation with no obligation."
        />

        <Reveal className="mt-10 flex justify-center">
          <div role="tablist" aria-label="Packages" className="inline-flex rounded-full border border-lavender/15 bg-white/[0.03] p-1">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`focus-ring relative min-h-11 rounded-full px-4 text-sm font-medium transition-colors duration-300 sm:px-6 ${
                  tab === t ? "bg-royal text-white shadow-[0_6px_20px_-6px_rgb(106_47_200/0.9)]" : "text-lavender/70"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10">
          {tab === "Packages" && (
            <>
              <div
                key="p"
                className="-mx-5 flex snap-x snap-mandatory animate-[word-in_.6s_var(--ease-out-expo)] gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 pt-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
              >
                {packagePlans.map((p, i) => {
                  const featured = p.slug === "web-apps-ecommerce";
                  return (
                    <article
                      key={p.slug}
                      className={`relative flex w-[84%] shrink-0 snap-start flex-col rounded-3xl border p-6 xs:w-[78%] md:w-auto ${
                        featured
                          ? "border-bright/50 bg-gradient-to-b from-royal/25 to-deep/30 shadow-[0_30px_80px_-30px_rgb(106_47_200/0.8)]"
                          : "border-lavender/10 bg-white/[0.03]"
                      }`}
                    >
                      {featured && (
                        <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-royal to-bright px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-white">
                          Most popular
                        </span>
                      )}
                      <span className="font-display text-sm text-lavender/35">0{i + 1}</span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">{p.name.replace("E-commerce", "E\u2011commerce")}</h3>
                      <p className="mt-1 text-sm font-medium text-lavender">{p.tagline}</p>
                      <p className="mt-3 text-sm leading-relaxed text-lavender/65">{p.summary}</p>
                      <div className="mt-5 flex items-center gap-2 rounded-2xl border border-lavender/10 bg-midnight/40 px-4 py-3 text-sm">
                        <span className="size-2 shrink-0 rounded-full bg-green-400 shadow-[0_0_8px_rgb(74_222_128)]" />
                        <span className="text-lavender/80">{p.cardNote}</span>
                      </div>
                      <ul className="mt-5 grid gap-2 text-sm text-mist/85">
                        {p.bestFor.slice(0, 4).map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <IconCheck className="mt-0.5 size-4 shrink-0 text-bright" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto grid gap-2 pt-6">
                        <button type="button" onClick={() => request(p.name)} className="btn btn-primary w-full !text-sm">
                          Get started
                        </button>
                        <Link href={`/pricing/${p.slug}`} className="btn btn-ghost group w-full !text-sm">
                          View more
                          <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
              <p className="mt-3 text-center text-xs text-lavender/45 md:hidden">Swipe to see all packages →</p>
              <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-lavender/60">
                You only pay for the features you need. Everything is listed in your <span className="text-lavender">private, written quotation</span> before any work starts.
              </p>
            </>
          )}

          {tab === "Maintenance" && (
            <div key="m" className="animate-[word-in_.6s_var(--ease-out-expo)]">
              <div className="grid gap-4 md:grid-cols-3">
                {maintenanceTiers.map((p) => (
                  <article
                    key={p.name}
                    className={`flex flex-col rounded-3xl border p-6 ${
                      p.featured ? "border-bright/50 bg-gradient-to-b from-royal/25 to-deep/30" : "border-lavender/10 bg-white/[0.03]"
                    }`}
                  >
                    <p className="eyebrow">{p.tag}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-white">{p.name.replace("E-commerce", "E\u2011commerce")}</h3>
                    <p className="mt-1 text-sm text-lavender/60">{p.for}</p>
                    <ul className="mt-6 grid gap-2.5 text-sm text-mist/85">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <IconCheck className="mt-0.5 size-4 shrink-0 text-bright" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button type="button" onClick={() => request(`Maintenance: ${p.name}`)} className="btn btn-primary mt-7 w-full !text-sm">
                      Get started
                    </button>
                  </article>
                ))}
              </div>
              <div className="mt-6 flex flex-col items-center gap-3 text-center">
                <p className="text-sm text-lavender/55">Exact support time, response times and fees are in your maintenance agreement. Monthly, quarterly or yearly billing. Cancel any time.</p>
                <Link href="/pricing/maintenance" className="btn btn-ghost group !text-sm">
                  How maintenance works: view more
                  <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          )}

        </div>

        {/* How you get your quote */}
        <Reveal className="mt-14 rounded-3xl border border-lavender/10 bg-gradient-to-br from-deep/70 to-midnight p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="eyebrow">How you get your quote</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">Clear, written and free</h3>
              <p className="mt-3 text-sm leading-relaxed text-lavender/65">
                The payment schedule and applicable taxes are written in your quotation, agreement and invoice. Third-party costs like hosting, domain, payment gateway and app store fees are not part of the quotation and are paid directly by you.
              </p>
            </div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {quoteSteps.map((q, i) => (
                <li key={q.title} className="rounded-2xl border border-lavender/10 bg-white/[0.03] p-5">
                  <p className="font-display text-2xl font-semibold text-gradient">0{i + 1}</p>
                  <p className="mt-1 font-semibold text-white">{q.title}</p>
                  <p className="mt-1 text-sm leading-snug text-lavender/70">{q.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
