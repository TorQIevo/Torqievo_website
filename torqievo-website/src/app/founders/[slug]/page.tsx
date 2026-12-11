import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs, CtaBand, LinkCards, PageShell } from "@/components/seo/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { IconCheck, IconLinkedIn, IconInstagram, IconXSocial } from "@/components/Icons";
import { abs, graph, pageMeta, personId, webPageLd } from "@/lib/seo";
import { founders, getFounder, site } from "@/lib/site";
import { whyWeStarted } from "@/lib/story";

export function generateStaticParams() {
  return founders.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/founders/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const f = getFounder(slug);
  if (!f) return {};
  return pageMeta({
    title: `${f.displayName}, ${f.role} & Co-founder of TORQIEVO`,
    description: `${f.displayName} is the co-founder and ${f.role} of TORQIEVO, a software company in Palakkad, Kerala. Senior software engineer. Read ${f.displayName}'s story.`,
    path: `/founders/${f.slug}`,
    type: "profile",
    image: `/og?title=${encodeURIComponent(`${f.displayName}, ${f.role}`)}&label=${encodeURIComponent("Co-founder")}&photo=${encodeURIComponent(f.photo)}`,
    keywords: [f.displayName, `${f.displayName} TORQIEVO`, `TORQIEVO ${f.short}`, `${f.displayName} Palakkad`, "TORQIEVO founder"],
  });
}

export default function FounderPage({ params }: PageProps<"/founders/[slug]">) {
  return (
    <PageShell>
      <Suspense fallback={<div className="container-x h-[60vh]" aria-busy="true" />}>
        <Body params={params} />
      </Suspense>
    </PageShell>
  );
}

const linkIcons = { linkedin: IconLinkedIn, instagram: IconInstagram, x: IconXSocial } as const;
const linkLabels = { linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", x: "X", website: "Website" } as const;

async function Body({ params }: { params: PageProps<"/founders/[slug]">["params"] }) {
  const { slug } = await params;
  const f = getFounder(slug);
  if (!f) notFound();
  const other = founders.find((x) => x.slug !== f.slug)!;
  const path = `/founders/${f.slug}`;
  const links = (Object.keys(f.links) as (keyof typeof f.links)[]).filter((k) => f.links[k]);

  return (
    <div className="container-x">
      <Breadcrumbs items={[{ name: "About", path: "/about" }, { name: "Founders", path: "/founders" }, { name: f.displayName, path }]} />
      <JsonLd
        data={graph({
          ...webPageLd({ path, name: `${f.displayName}, ${f.role} of TORQIEVO`, description: f.bio, type: "ProfilePage" }),
          mainEntity: { "@id": personId(f.slug) },
          primaryImageOfPage: abs(f.photo),
        })}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-b from-mist to-lavender">
            <Image src={f.photo} alt={`${f.displayName}, ${f.role} and co-founder of TORQIEVO`} fill priority sizes="(max-width: 1024px) 384px, 40vw" className="object-cover object-top" />
          </div>
          {links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {links.map((k) => {
                const Icon = k in linkIcons ? linkIcons[k as keyof typeof linkIcons] : null;
                return (
                  <li key={k}>
                    <a href={f.links[k]} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lavender/15 px-4 text-sm text-lavender hover:border-bright hover:text-white">
                      {Icon && <Icon className="size-4" />} {linkLabels[k]}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div>
          <p className="eyebrow">{f.short} · Co-founder</p>
          <h1 className="mt-3 font-display text-[2.3rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">{f.displayName}</h1>
          <p className="mt-2 font-display text-lg font-medium text-lavender">
            {f.role}, <Link href="/about" className="underline underline-offset-4 hover:text-white">{site.name}</Link>
          </p>

          <blockquote className="mt-8 rounded-3xl border-l-4 border-bright bg-white/[0.03] p-6 font-display text-xl font-medium leading-snug text-white">
            &ldquo;{f.quote}&rdquo;
          </blockquote>

          <section className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-lavender/80">
            <h2 className="font-display text-2xl font-semibold text-white">About {f.displayName}</h2>
            {f.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>

          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-white">At TORQIEVO, {f.displayName.split(" ")[0]} leads</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {f.leads.map((l) => (
                <li key={l} className="flex items-start gap-3 rounded-2xl bg-white/[0.03] p-4 text-mist/90">
                  <IconCheck className="mt-0.5 size-5 shrink-0 text-bright" /> {l}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 rounded-3xl bg-mist p-6 text-midnight sm:p-8">
            <p className="eyebrow !text-royal">Why TORQIEVO</p>
            <p className="mt-3 leading-relaxed text-deep/80">{whyWeStarted.short}</p>
            <Link href="/our-story" className="btn btn-primary mt-5 !min-h-[44px]">Read our story</Link>
          </section>

          <section className="mt-10 grid gap-2 rounded-3xl border border-lavender/10 p-6 text-sm text-lavender/80 sm:grid-cols-2">
            <p><span className="text-lavender/50">Role:</span> {f.role} and co-founder</p>
            <p><span className="text-lavender/50">Company:</span> {site.name}</p>
            <p><span className="text-lavender/50">Background:</span> Senior software engineer</p>
            <p><span className="text-lavender/50">Based in:</span> {site.address.locality}, {site.address.region}, India</p>
          </section>
        </div>
      </div>

      <LinkCards
        title="Keep exploring"
        links={[
          { href: `/founders/${other.slug}`, label: other.displayName, note: `${other.role} and co-founder` },
          { href: "/about", label: "About TORQIEVO", note: "Mission, values and how we work" },
          { href: "/services", label: "What we build", note: "Websites, apps and software" },
        ]}
      />
      <CtaBand title={`Talk to ${f.displayName.split(" ")[0]} and the team about your project.`} />
    </div>
  );
}
