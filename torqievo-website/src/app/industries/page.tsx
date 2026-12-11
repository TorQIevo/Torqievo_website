import type { Metadata } from "next";
import { PageShell } from "@/components/seo/Blocks";
import { HubBody } from "@/components/seo/Landing";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Software, Websites & Apps for Every Industry",
  description: "Websites, online stores, apps and software for clothing, jewellery, spare parts, restaurants, clinics, salons, retail, schools, real estate and startups.",
  path: "/industries",
  label: "Industries",
});

export default function Page() {
  return (
    <PageShell>
      <HubBody hub="industries" title={"Built for the businesses we serve"} intro={"Every industry runs differently. Here's how we help clothing stores, jewellers, spare parts dealers, restaurants, clinics, salons, shops, schools, builders and startups."} />
    </PageShell>
  );
}
