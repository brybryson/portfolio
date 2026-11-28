import { createFileRoute } from "@tanstack/react-router";
import { FeaturedWorks } from "@/components/projects/FeaturedWorks";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Featured Works | Bryant Melliza" },
      {
        name: "description",
        content:
          "AI agents, web apps, and automations shipped and working for real businesses — Northlane Studio, Lumina Dental Studio, Solace Point, and more.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return <FeaturedWorks />;
}
