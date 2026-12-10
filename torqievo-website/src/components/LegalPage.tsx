import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { site } from "@/lib/site";

export const LEGAL_EFFECTIVE = "1 January 2027";
export const LEGAL_UPDATED = "1 January 2027";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="pb-20 pt-[calc(7rem+env(safe-area-inset-top,0px))] sm:pt-36">
        <div className="container-x max-w-3xl">
          <nav className="text-sm text-lavender/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> {title}
          </nav>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-lavender/55">
            Effective {LEGAL_EFFECTIVE} · Last updated {LEGAL_UPDATED}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-lavender/80">{intro}</p>
          <div className="legal mt-10 space-y-8 text-[0.98rem] leading-relaxed text-lavender/80">{children}</div>
          <div className="mt-12 rounded-3xl border border-lavender/10 bg-white/[0.03] p-6 text-sm text-lavender/75">
            Questions? Write to <a href={`mailto:${site.email}`} className="text-bright underline underline-offset-2">{site.email}</a> or call{" "}
            <a href={site.phoneHref} className="text-bright underline underline-offset-2">{site.phone}</a>. {site.name}, {site.address.locality},{" "}
            {site.address.region} {site.address.postalCode}, {site.address.country}.
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function Clause({ n, title, children }: { n?: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-white">
        {n ? <span className="mr-2 text-bright">{n}.</span> : null}
        {title}
      </h2>
      <div className="mt-3 space-y-3 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-1.5">{children}</div>
    </section>
  );
}
