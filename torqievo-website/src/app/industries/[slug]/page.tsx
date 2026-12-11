import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageShell } from "@/components/seo/Blocks";
import { LandingBody } from "@/components/seo/Landing";
import { getIndustry, industryPages } from "@/lib/landing";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return industryPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: `/industries/${page.slug}`, keywords: page.keywords, label: page.eyebrow, ogTitle: page.h1 });
}

/** The URL is read inside Suspense, as Next.js instant navigation expects. Every page is prerendered at build time. */
export default function Page({ params }: PageProps<"/industries/[slug]">) {
  return (
    <PageShell>
      <Suspense fallback={<div className="container-x h-[60vh]" aria-busy="true" />}>
        <Body params={params} />
      </Suspense>
    </PageShell>
  );
}

async function Body({ params }: { params: PageProps<"/industries/[slug]">["params"] }) {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) notFound();
  return <LandingBody page={page} hub="industries" />;
}
