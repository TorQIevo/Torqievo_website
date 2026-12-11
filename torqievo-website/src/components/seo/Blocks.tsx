import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { IconArrow, IconPlus, IconWhatsApp } from "@/components/Icons";
import { GetStartedButton } from "@/components/GetStartedButton";
import { breadcrumbLd, faqLd, graph } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export type Crumb = { name: string; path: string };

/** Header + main + footer for content pages. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="pb-24 pt-[calc(6rem+env(safe-area-inset-top,0px))] sm:pt-32">
        {children}
      </main>
      <Footer />
    </>
  );
}

/** Visible breadcrumb trail plus its BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-lavender/50">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i < all.length - 1 ? (
                <Link href={c.path} className="hover:text-white">{c.name}</Link>
              ) : (
                <span aria-current="page" className="text-lavender/80">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={graph(breadcrumbLd(all))} />
    </>
  );
}

/** FAQ list that works without JavaScript, plus FAQPage structured data. */
export function FaqList({ faqs, title = "Frequently asked questions", withLd = true }: { faqs: { q: string; a: string }[]; title?: string; withLd?: boolean }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-title" className="mt-20">
      <h2 id="faq-title" className="font-display text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
      <div className="mt-6 divide-y divide-lavender/10 border-y border-lavender/10">
        {faqs.map((f, i) => (
          <details key={f.q} className="group" open={i === 0}>
            <summary className="focus-ring flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 font-display text-[1.02rem] font-medium text-mist sm:text-lg [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-lavender/20 text-lavender transition-transform duration-300 group-open:rotate-45 group-open:bg-royal group-open:text-white">
                <IconPlus className="size-4" />
              </span>
            </summary>
            <p className="pb-5 pr-10 leading-relaxed text-lavender/75">{f.a}</p>
          </details>
        ))}
      </div>
      {withLd && <JsonLd data={graph(faqLd(faqs))} />}
    </section>
  );
}

/** A grid of link cards used for internal linking between related pages. */
export function LinkCards({ title, eyebrow, links }: { title: string; eyebrow?: string; links: { href: string; label: string; note?: string }[] }) {
  if (!links.length) return null;
  return (
    <section className="mt-16">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-lavender/10 bg-white/[0.03] p-4 transition-colors hover:border-bright/40">
              <span>
                <span className="block font-semibold text-white">{l.label}</span>
                {l.note && <span className="mt-0.5 block text-sm text-lavender/60">{l.note}</span>}
              </span>
              <IconArrow className="size-5 shrink-0 text-bright transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Closing call to action used at the bottom of content pages. */
export function CtaBand({ plan = "Not sure yet", title = "Tell us what you need. We'll take it from there." }: { plan?: string; title?: string }) {
  return (
    <section className="mt-20 overflow-hidden rounded-[2rem] border border-bright/40 bg-gradient-to-br from-deep via-[#2a1563] to-royal/60 p-6 shadow-[0_40px_100px_-40px_rgb(106_47_200/0.9)] sm:p-10">
      <p className="eyebrow !text-lavender">Free consultation</p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-lavender/80">
        Talk to the founders directly. We&apos;ll understand your business and send a free, itemised written quotation with no obligation.
      </p>
      <div className="mt-7 flex flex-col gap-3 xs:flex-row">
        <GetStartedButton plan={plan} className="btn bg-white !text-midnight hover:bg-mist">Get a free quotation</GetStartedButton>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !border-white/30">
          <IconWhatsApp className="size-4" /> WhatsApp us
        </a>
      </div>
      <p className="mt-5 text-sm text-lavender/70">
        Or call <a href={site.phoneHref} className="text-white underline underline-offset-2">{site.phone}</a> · <a href={`mailto:${site.email}`} className="text-white underline underline-offset-2">{site.email}</a>
      </p>
    </section>
  );
}
