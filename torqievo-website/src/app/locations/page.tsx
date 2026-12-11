import type { Metadata } from "next";
import { PageShell } from "@/components/seo/Blocks";
import { HubBody } from "@/components/seo/Landing";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Where We Work: Palakkad, Kerala, India & Worldwide",
  description: "TORQIEVO is a software company based in Palakkad, Kerala, working with businesses across Kerala, Coimbatore, all of India and international clients.",
  path: "/locations",
  label: "Locations",
});

export default function Page() {
  return (
    <PageShell>
      <HubBody hub="locations" title={"From Palakkad to the world"} intro={"We're based in Palakkad, Kerala. We meet local clients in person and work with businesses across India and overseas online."} />
    </PageShell>
  );
}
