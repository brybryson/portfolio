import { createFileRoute } from "@tanstack/react-router";
import { TechReviews } from "@/components/tech-reviews/TechReviews";

export const Route = createFileRoute("/tech-reviews")({
  head: () => ({
    meta: [
      { title: "Technologies & Reviews | Bryant Melliza" },
      {
        name: "description",
        content:
          "Integrate AI Tools, languages, frameworks, cloud databases, DevOps pipelines, and client reviews.",
      },
      { property: "og:title", content: "Technologies & Reviews | Bryant Melliza" },
      {
        property: "og:description",
        content:
          "Integrate AI Tools, languages, frameworks, cloud databases, DevOps pipelines, and client reviews.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TechReviewsPage,
});

function TechReviewsPage() {
  return <TechReviews />;
}
