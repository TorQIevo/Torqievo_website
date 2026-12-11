import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageShell } from "@/components/seo/Blocks";
import { LandingBody } from "@/components/seo/Landing";
import { getService, servicePages } from "@/lib/landing";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getService(slug);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: `/services/${page.slug}`, keywords: page.keywords, label: page.eyebrow, ogTitle: page.h1 });
}

/** The URL is read inside Suspense, as Next.js instant navigation expects. Every page is prerendered at build time. */
export default function Page({ params }: PageProps<"/services/[slug]">) {
  return (
    <PageShell>
      <Suspense fallback={<div className="container-x h-[60vh]" aria-busy="true" />}>
        <Body params={params} />
      </Suspense>
    </PageShell>
  );
}

async function Body({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const page = getService(slug);
  if (!page) notFound();
  return <LandingBody page={page} hub="services" />;
}
