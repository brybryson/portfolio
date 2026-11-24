import { useState, type ReactNode } from "react";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "automation",
    num: "01",
    title: "AI & Workflow Automation",
    description:
      "Hand repetitive work to systems that run themselves, so your team spends its hours on growth, not manual data entry.",
    tags: ["n8n", "Make", "Zapier", "LLM agents", "API integrations"],
    icon: (
      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
    ),
  },
  {
    id: "design",
    num: "02",
    title: "UI/UX Design & Prototyping",
    description:
      "Clear, usable interfaces that customers understand on the first try, tested before a single line of code is written.",
    tags: ["User Research", "Wireframes", "Figma prototypes", "Design systems"],
    icon: (
      <>
        <path d="M12 20l7-7-4-4-7 7-1 5z" />
        <path d="M14 7l3-3 4 4-3 3" />
      </>
    ),
  },
  {
    id: "web-saas",
    num: "03",
    title: "Full-Stack Web & SaaS Platforms",
    description:
      "Fast, secure web products that convert visitors and take payments, built to reliably scale with your growing customer base.",
    tags: ["React / Next.js", "Node.js", "Databases", "Auth", "Stripe payments"],
    icon: (
      <>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
      </>
    ),
  },
  {
    id: "chatbots",
    num: "04",
    title: "AI Chatbots & RAG Companions",
    description:
      "Assistants that answer from your own knowledge base and capture qualified leads after hours, around the clock.",
    tags: ["Knowledge-base chat", "Vector search", "Custom assistants", "pgvector"],
    icon: (
      <>
        <rect x="4" y="8" width="16" height="11" rx="4" />
        <path d="M12 4v4M9 13h.01M15 13h.01M9 16.5h6" />
      </>
    ),
  },
  {
    id: "enterprise-pos",
    num: "05",
    title: "Custom Enterprise & POS Systems",
    description:
      "One unified system for stock, billing, and reporting, with precise permission controls for every role on your team.",
    tags: ["Inventory", "Billing", "Role-based dashboards", "Reporting"],
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h4" />
      </>
    ),
  },
];

export default function WhatIBuild() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const toggle = (index: number) => {
    setActiveIdx((current) => (current === index ? -1 : index));
  };

  return (
    <section id="services" className="wib-section relative w-full py-16 sm:py-24 bg-white overflow-hidden">
      {/* Ambient background glow */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-blue-50/40 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full relative z-10">
        {/* Standardized Section Head: Title Left, 2-line Description Right */}
        <div className="section-head mb-10 sm:mb-14">
          <h2>
            What I build.
          </h2>
          <p>
            Custom web platforms, automated workflows, and AI systems engineered to solve operational bottlenecks.
          </p>
        </div>

        {/* Services Accordion List */}
        <div className="wib-container" role="region" aria-label="Services and capabilities list">
          <div className="wib-list">
            {SERVICES.map((s, idx) => {
              const isOpen = activeIdx === idx;
              return (
                <div
                  key={s.id}
                  className={`wib-row ${isOpen ? "is-open" : ""}`}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(idx);
                    }
                  }}
                  onMouseEnter={() => {
                    if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                      setActiveIdx(idx);
                    }
                  }}
                >
                  <div className="wib-header">
                    <span className="wib-num">{s.num}</span>
                    <h3 className="wib-title">{s.title}</h3>
                    <div className="wib-icon-tile" aria-hidden="true">
                      <svg
                        className="w-5 h-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {s.icon}
                      </svg>
                    </div>
                  </div>

                  <div className="wib-body">
                    <div className="wib-content">
                      <p className="wib-desc">{s.description}</p>
                      <div className="wib-tags" aria-label={`Technologies for ${s.title}`}>
                        {s.tags.map((tag) => (
                          <span key={tag} className="wib-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
