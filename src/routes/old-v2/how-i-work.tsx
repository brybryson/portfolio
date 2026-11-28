import { createFileRoute } from "@tanstack/react-router";
import { requireLocalhostOnly } from "@/lib/localhostOnly";
import { HowIWork } from "@/components/how-i-work/HowIWork";

export const Route = createFileRoute("/old-v2/how-i-work")({
  head: () => ({
    meta: [
      { title: "How I Work — Engineering Methodology | Bryant Melliza" },
      {
        name: "description",
        content:
          "From Vision to Production Software with Precision Engineering. A structured 5-phase methodology: Discover, Plan, Build, Test, Deploy.",
      },
      {
        property: "og:title",
        content: "How I Work — Engineering Methodology | Bryant Melliza",
      },
      {
        property: "og:description",
        content:
          "From Vision to Production Software with Precision Engineering. A structured 5-phase methodology: Discover, Plan, Build, Test, Deploy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowIWorkPage,
});

function HowIWorkPage() {
  return <HowIWork />;
}
