import { createFileRoute, Link } from "@tanstack/react-router";
import { requireLocalhostOnly } from "@/lib/localhostOnly";
import { ArrowLeft } from "lucide-react";
import ProblemsAndSolutions from "@/components/problems-and-solutions/ProblemsAndSolutions";

export const Route = createFileRoute("/old-v2/problemsAnswers")({
  head: () => ({
    meta: [
      { title: "Problems & Solutions Archive | Bryant Melliza" },
      {
        name: "description",
        content:
          "Archived Problems I Solve and Services & Digital Solutions sections.",
      },
    ],
  }),
  component: ProblemsAnswersPage,
});

function ProblemsAnswersPage() {
  return (
    <div className="relative min-h-screen bg-white text-[#09244b]">
      <header className="fixed top-5 left-5 sm:left-8 z-50 flex items-center gap-3">
        <Link
          to="/home"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-xs font-semibold text-[#09244b] shadow-sm backdrop-blur-md transition hover:bg-white hover:border-blue-300 hover:shadow-md"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </header>

      <div className="pt-10">
        <ProblemsAndSolutions />
      </div>
    </div>
  );
}
