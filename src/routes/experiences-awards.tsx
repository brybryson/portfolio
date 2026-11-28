import { createFileRoute } from "@tanstack/react-router";
import { ExperiencesEducation } from "@/components/experience/ExperiencesEducation";

export const Route = createFileRoute("/experiences-awards")({
  head: () => ({
    meta: [
      { title: "Experiences & Awards | Bryant Melliza" },
      {
        name: "description",
        content:
          "Four software developer roles, university honors, and industry-verified certifications.",
      },
    ],
  }),
  component: ExperiencesAwardsPage,
});

function ExperiencesAwardsPage() {
  return <ExperiencesEducation />;
}
