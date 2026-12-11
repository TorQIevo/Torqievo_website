import Link from "next/link";
import { IconCheck, IconWhatsApp } from "@/components/Icons";
import { GetStartedButton } from "@/components/GetStartedButton";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, CtaBand, FaqList, LinkCards } from "./Blocks";
import { getIndustry, getLocation, getService, hubs, type Landing } from "@/lib/landing";
import { graph, serviceLd, webPageLd } from "@/lib/seo";
import { founders, steps, whatsappLink } from "@/lib/site";
import { getPlan } from "@/lib/plans";

export type HubKey = keyof typeof hubs;

const toLink = (hub: HubKey) => (slug: string) => {
  const p = hub === "services" ? getService(slug) : hub === "industries" ? getIndustry(slug) : getLocation(slug);
  return p ? { href: `${hubs[hub].path}/${p.slug}`, label: p.name, note: p.lead.split(". ")[0].slice(0, 90) } : null;
};
const links = (hub: HubKey, slugs: string[] = []) => slugs.map(toLink(hub)).filter((x): x is NonNullable<typeof x> => !!x);

/** Full landing page body for a service, industry or location. */
export function LandingBody({ page, hub }: { page: Landing; hub: HubKey }) {
  const path = `${hubs[hub].path}/${page.slug}`;
  const pkg = page.packageSlug ? getPlan(page.packageSlug) : undefined;
  return (
    <div className="container-x">
      <Breadcrumbs items={[{ name: hubs[hub].label, path: hubs[hub].path }, { name: page.name, path }]} />
      <JsonLd
        data={graph(
          webPageLd({ path, name: page.title, description: page.description }),
          serviceLd({ name: page.h1, description: page.description, path, areaServed: hub === "locations" ? page.name : undefined }),
        )}
      />

      {/* Hero */}
      <header className="mt-6 max-w-3xl">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1 className="mt-3 font-display text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-lavender/80">{page.lead}</p>
        <div className="mt-7 flex flex-col gap-3 xs:flex-row">
          <GetStartedButton plan={page.plan} className="btn btn-primary">Get a free quotation</GetStartedButton>
          <a href={whatsappLink(`Hi TORQIEVO, I found you through your ${page.name} page and I'd like to talk.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <IconWhatsApp className="size-4" /> WhatsApp us
          </a>
        </div>
      </header>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="space-y-5 text-[1.05rem] leading-relaxed text-lavender/80">
          {page.body.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
        {page.problems && (
          <aside className="self-start rounded-3xl border border-lavender/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="font-display text-lg font-semibold text-white">{page.problemsTitle}</h2>
            <ul className="mt-4 grid gap-3">
              {page.problems.map((p) => (
                <li key={p} className="flex items-start gap-3 text-mist/90">
                  <IconCheck className="mt-0.5 size-5 shrink-0 text-bright" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      {/* Features */}
      <section className="mt-20">
        <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">{page.featuresTitle}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.features.map((f) => (
            <li key={f.title} className="rounded-3xl border border-lavender/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6">
              <h3 className="font-display text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-lavender/70">{f.body}</p>
            </li>
          ))}
        </ul>
        {pkg && (
          <p className="mt-6 text-sm text-lavender/70">
            See everything included in our{" "}
            <Link href={`/pricing/${pkg.slug}`} className="text-bright underline underline-offset-2 hover:text-white">{pkg.name}</Link> package.
          </p>
        )}
      </section>

      {/* How we work */}
      <section className="mt-20">
        <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">How we work with you</h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.step} className="rounded-2xl bg-white/[0.03] p-5">
              <span className="font-display text-sm font-semibold text-bright">{s.step}</span>
              <p className="mt-1 font-semibold text-white">{s.title}</p>
              <p className="mt-1 text-sm text-lavender/70">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Why TORQIEVO */}
      <section className="mt-20 rounded-[2rem] bg-mist p-6 text-midnight sm:p-10">
        <p className="eyebrow !text-royal">Why TORQIEVO</p>
        <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Founded by senior software engineers</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-deep/80">
          TORQIEVO was founded in Palakkad, Kerala by {founders.map((f) => f.displayName).join(" and ")}, senior software engineers with
          years of experience building and scaling software for businesses in IT companies. They left their jobs to build what real
          businesses need, with care, honesty and support that continues after launch.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/about" className="btn btn-primary !min-h-[44px]">Our story</Link>
          {founders.map((f) => (
            <Link key={f.slug} href={`/founders/${f.slug}`} className="btn !min-h-[44px] border border-royal/25 text-royal hover:bg-white">
              {f.displayName}, {f.short}
            </Link>
          ))}
        </div>
      </section>

      <FaqList faqs={page.faqs} />

      <LinkCards eyebrow="Keep exploring" title="Related services" links={links("services", page.related.services?.filter((s) => s !== page.slug))} />
      <LinkCards title="Industries we serve" links={links("industries", page.related.industries)} />
      <LinkCards title="Where we work" links={links("locations", page.related.locations?.filter((s) => s !== page.slug))} />

      <CtaBand plan={page.plan} />
    </div>
  );
}

/** Index page listing every page in a hub. */
export function HubBody({ hub, title, intro }: { hub: HubKey; title: string; intro: string }) {
  const h = hubs[hub];
  return (
    <div className="container-x">
      <Breadcrumbs items={[{ name: h.label, path: h.path }]} />
      <header className="mt-6 max-w-3xl">
        <h1 className="font-display text-[2.1rem] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-lavender/80">{intro}</p>
      </header>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {h.pages.map((p) => (
          <li key={p.slug}>
            <Link href={`${h.path}/${p.slug}`} className="group flex h-full flex-col rounded-3xl border border-lavender/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 transition-colors hover:border-bright/40">
              <span className="eyebrow">{p.eyebrow}</span>
              <h2 className="mt-2 font-display text-xl font-semibold text-white">{p.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-lavender/70">{p.lead}</p>
              <span className="mt-4 text-sm font-semibold text-bright group-hover:text-white">Learn more →</span>
            </Link>
          </li>
        ))}
      </ul>
      <CtaBand />
    </div>
  );
}
