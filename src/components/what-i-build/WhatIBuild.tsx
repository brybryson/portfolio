import { useState, type ReactNode } from "react";

interface ServiceItem {
  id: string;
  num: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "full-stack",
    num: "01",
    category: "Platform engineering",
    title: "Full-Stack Development",
    description:
      "Building complete digital platforms, from intuitive interfaces to robust backend systems and database integrations.",
    tags: [
      "Custom web applications",
      "Business management systems",
      "E-commerce platforms",
      "API & database integration",
    ],
    icon: (
      <>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
        <path d="M3 18l9 5 9-5" />
      </>
    ),
  },
  {
    id: "ui-ux",
    num: "02",
    category: "Experience & interface",
    title: "UI/UX Design",
    description:
      "Designing intuitive, accessible, and visually engaging digital experiences that balance user needs with business goals.",
    tags: [
      "User interface design",
      "User experience planning",
      "Wireframing & prototyping",
      "Responsive design",
    ],
    icon: (
      <>
        <path d="M12 20l7-7-4-4-7 7-1 5z" />
        <path d="M14 7l3-3 4 4-3 3" />
      </>
    ),
  },
  {
    id: "mobile",
    num: "03",
    category: "Mobile",
    title: "Mobile Application Development",
    description:
      "Creating convenient mobile experiences that make digital services and business processes accessible on the go.",
    tags: [
      "Android-first applications",
      "Cross-platform development",
      "Mobile interfaces",
      "Backend integration",
    ],
    icon: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <circle cx="12" cy="18" r="1" />
      </>
    ),
  },
  {
    id: "ai-solutions",
    num: "04",
    category: "Artificial intelligence",
    title: "AI-Powered Solutions",
    description:
      "Integrating practical AI capabilities into applications and workflows to make information more accessible and everyday tasks more intelligent.",
    tags: [
      "AI chatbots",
      "RAG knowledge assistants",
      "Intelligent information retrieval",
      "AI-powered applications",
    ],
    icon: (
      <>
        <rect x="4" y="8" width="16" height="11" rx="4" />
        <path d="M12 4v4M9 13h.01M15 13h.01M9 16.5h6" />
      </>
    ),
  },
  {
    id: "workflow-automation",
    num: "05",
    category: "Systems integration",
    title: "Business Workflow Automation",
    description:
      "Streamlining business operations by connecting applications, automating repetitive tasks, and improving how information moves between systems.",
    tags: [
      "Workflow automation",
      "Email & notification automation",
      "Application integrations",
      "Data processing",
    ],
    icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  },
  {
    id: "qa-testing",
    num: "06",
    category: "Quality engineering",
    title: "Software Testing & Quality Assurance",
    description:
      "Improving software reliability through structured testing, identifying issues, and validating application functionality before release.",
    tags: [
      "Functional testing",
      "Regression testing",
      "API validation",
      "End-to-end testing",
      "Bug documentation",
    ],
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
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
            Clean, scalable, and intuitive engineering tailored for modern digital platforms and systems.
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
                      <small className="wib-cat">{s.category}</small>
                      <p className="wib-desc">{s.description}</p>
                      <div className="wib-tags" aria-label={`Capabilities for ${s.title}`}>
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
