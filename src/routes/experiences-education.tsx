import { createFileRoute } from "@tanstack/react-router";
import { ExperiencesEducation } from "@/components/experience/ExperiencesEducation";

export const Route = createFileRoute("/experiences-education")({
  head: () => ({
    meta: [
      { title: "Experience & Education | Bryant Melliza" },
      {
        name: "description",
        content:
          "Four software developer roles, production client deliveries, and continuous university honors.",
      },
    ],
  }),
  component: ExperiencesEducationPage,
});

function ExperiencesEducationPage() {
  return <ExperiencesEducation />;
}
