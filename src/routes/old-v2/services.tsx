import { createFileRoute, Link } from "@tanstack/react-router";
import { requireLocalhostOnly } from "@/lib/localhostOnly";
import { ArrowLeft } from "lucide-react";
import { ServicesBox } from "@/components/services/ServicesBox";

export const Route = createFileRoute("/old-v2/services")({
  head: () => ({
    meta: [
      { title: "What I Build — Services | Bryant Melliza" },
      {
        name: "description",
        content:
          "Full-stack web, mobile apps, AI solutions, workflow automation, system integration and software testing.",
      },
      { property: "og:title", content: "What I Build — Services | Bryant Melliza" },
      {
        property: "og:description",
        content:
          "Full-stack web, mobile apps, AI solutions, workflow automation, system integration and software testing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="services-in-motion relative min-h-screen bg-[oklch(0.985_0.002_250)] text-[oklch(0.25_0.018_255)]">
      {/* Minimal Floating Return to Portfolio Navigation */}
      <header className="fixed top-5 left-5 sm:left-8 z-50 flex items-center gap-3">
        <Link
          to="/old-v2/home"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/85 px-4 py-2 text-xs font-semibold text-neutral-800 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-black hover:shadow-md"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </header>

      <ServicesBox />
    </div>
  );
}
