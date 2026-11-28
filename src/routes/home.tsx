import { createFileRoute } from "@tanstack/react-router";
import { TechReviews } from "@/components/tech-reviews/TechReviews";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "Bryant Melliza — Full-Stack & AI Systems Architect" },
      {
        name: "description",
        content:
          "Portfolio of Bryant Melliza — Full-Stack Developer & AI Systems Architect building scalable web apps, AI integrations, and autonomous workflows.",
      },
      { property: "og:title", content: "Bryant Melliza — Full-Stack & AI Systems Architect" },
      {
        property: "og:description",
        content:
          "Portfolio of Bryant Melliza — Full-Stack Developer & AI Systems Architect building scalable web apps, AI integrations, and autonomous workflows.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return <TechReviews />;
}
