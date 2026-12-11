import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs, CtaBand, LinkCards, PageShell } from "@/components/seo/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { IconCheck } from "@/components/Icons";
import { getGuide, guides } from "@/lib/guides";
import { abs, graph, ORG_ID, pageMeta, personId } from "@/lib/seo";
import { founders } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMeta({ title: g.title, description: g.description, path: `/guides/${g.slug}`, keywords: g.keywords, label: "Guide", type: "article" });
}

export default function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  return (
    <PageShell>
      <Suspense fallback={<div className="container-x h-[60vh]" aria-busy="true" />}>
        <Body params={params} />
      </Suspense>
    </PageShell>
  );
}

const titleFor = (href: string) =>
  href
    .split("/")
    .pop()!
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

async function Body({ params }: { params: PageProps<"/guides/[slug]">["params"] }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  return (
    <article className="container-x max-w-3xl">
      <Breadcrumbs items={[{ name: "Guides", path: "/guides" }, { name: g.title, path }]} />
      <JsonLd
        data={graph({
          "@type": "Article",
          "@id": `${abs(path)}#article`,
          headline: g.title,
          description: g.description,
          url: abs(path),
          datePublished: g.published,
          dateModified: g.updated,
          inLanguage: "en-IN",
          author: founders.map((f) => ({ "@id": personId(f.slug) })),
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: abs(path),
          keywords: g.keywords.join(", "),
        })}
      />
      <header className="mt-6">
        <p className="eyebrow">Guide · {g.readMins} min read</p>
        <h1 className="mt-3 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">{g.title}</h1>
        <p className="mt-4 text-sm text-lavender/60">
          By{" "}
          {founders.map((f, i) => (
            <span key={f.slug}>
              {i > 0 && " and "}
              <Link href={`/founders/${f.slug}`} className="text-lavender underline underline-offset-2 hover:text-white">{f.displayName}</Link>
            </span>
          ))}{" "}
          · Updated <time dateTime={g.updated}>{new Date(g.updated + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
        </p>
        <p className="mt-6 text-lg leading-relaxed text-lavender/85">{g.intro}</p>
      </header>
      <div className="mt-10 space-y-10">
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p.slice(0, 30)} className="mt-3 leading-relaxed text-lavender/80">{p}</p>
            ))}
            {s.points && (
              <ul className="mt-4 grid gap-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-mist/90">
                    <IconCheck className="mt-0.5 size-5 shrink-0 text-bright" /> {p}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <LinkCards title="Related pages" links={g.related.map((href) => ({ href, label: titleFor(href) }))} />
      <LinkCards title="More guides" links={guides.filter((x) => x.slug !== g.slug).map((x) => ({ href: `/guides/${x.slug}`, label: x.title }))} />
      <CtaBand />
    </article>
  );
}
