import type { Metadata } from "next";
import { PageShell } from "@/components/seo/Blocks";
import { HubBody } from "@/components/seo/Landing";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Website, App & Software Development Services",
  description: "E-commerce websites, web apps, mobile apps, custom software, AI assistants, business websites and maintenance by TORQIEVO, for businesses in India and worldwide.",
  path: "/services",
  label: "Services",
});

export default function Page() {
  return (
    <PageShell>
      <HubBody hub="services" title={"Everything we build for your business"} intro={"From a simple business website to complete custom software and AI assistants, here is everything TORQIEVO builds, for businesses in Palakkad, across India and around the world."} />
    </PageShell>
  );
}
