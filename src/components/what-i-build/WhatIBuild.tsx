import { useState, useEffect, useRef, type ReactNode, type MouseEvent } from "react";

interface ServiceItem {
  id: string;
  num: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
  graphic: ReactNode;
}

/* ================= 6 Animated Graphic Cards from services-2-animated.html ================= */

function GraphicFullStack() {
  return (
    <div className="wib-vis c1">
      <span className="wib-vis-num">01</span>
      <div className="stack">
        <div className="lyr">
          <b>Interface</b>
          <span>React · Next.js</span>
        </div>
        <div className="lyr">
          <b>API</b>
          <span>REST · Auth</span>
        </div>
        <div className="lyr">
          <b>Database</b>
          <span>SQL · Cache</span>
        </div>
        <span className="wib-stack-cur" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path
              d="M2 1l11 6-5 1.5L6 14z"
              fill="#0067f0"
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

function GraphicUIUX() {
  return (
    <div className="wib-vis c2">
      <span className="wib-vis-num">02</span>
      <div className="ui">
        <div className="u-hd" />
        <div className="u-row">
          <div className="u-img" />
          <div className="u-tx">
            <i />
            <i />
          </div>
        </div>
        <div className="u-btn">Book now</div>
      </div>
      <span className="cur">
        <svg viewBox="0 0 16 16">
          <path d="M2 1l11 6-5 1.5L6 14z" fill="#0b1630" stroke="#fff" strokeWidth="1" />
        </svg>
      </span>
    </div>
  );
}

function GraphicMobile() {
  return (
    <div className="wib-vis c3">
      <span className="wib-vis-num">03</span>
      <div className="phone">
        <div className="scr">
          <div className="t" />
          <div className="r">
            <b />
            <i />
          </div>
          <div className="r">
            <b />
            <i />
          </div>
          <div className="r">
            <b />
            <i />
          </div>
          <div className="toast">Order confirmed ✓</div>
        </div>
      </div>
      <span className="chipf">Android-first</span>
    </div>
  );
}

function GraphicAI() {
  return (
    <div className="wib-vis c4">
      <span className="wib-vis-num">04</span>
      <div className="chat">
        <div className="bub bq">
          <span className="bq-type">Where is the latest supplier contract?</span>
        </div>
        <div className="bub ba">
          <div className="dots" aria-label="Thinking">
            <i />
            <i />
            <i />
          </div>
          <div className="ans">
            <span className="ans-text">Found it, updated this month.</span>
            <span className="src">
              <svg
                className="w-3 h-3 inline-block mr-1 -mt-0.5 text-blue-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              contract.pdf
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphicAutomation() {
  return (
    <div className="wib-vis c5">
      <span className="wib-vis-num">05</span>
      <div className="flow">
        <div className="nd">
          Form
          <br />
          sent
        </div>
        <div className="ln" />
        <div className="nd">Process</div>
        <div className="ln" />
        <div className="nd">
          Email
          <br />
          out
        </div>
      </div>
    </div>
  );
}

function GraphicQA() {
  return (
    <div className="wib-vis c6">
      <span className="wib-vis-num">06</span>
      <div className="qa">
        <div className="qr">
          <span className="ck" />
          Unit tests
        </div>
        <div className="qr">
          <span className="ck" />
          API contract
        </div>
        <div className="qr">
          <span className="ck" />
          Access rules
        </div>
        <div className="qr">
          <span className="ck" />
          Technical SEO
        </div>
        <div className="sum">All checks passed</div>
      </div>
    </div>
  );
}

/* ================= Service List Definitions ================= */

const SERVICES: ServiceItem[] = [
  {
    id: "discovery-architecture",
    num: "01",
    category: "Phase 01 · Days 1–3",
    title: "Discovery & System Architecture",
    description:
      "Audit your current workflows, pinpoint manual bottlenecks, and lock in the database schema, API contracts, and technical roadmap.",
    tags: [
      "Deliverable: Technical Blueprint",
      "Database Schema",
      "API Contract Spec",
      "Milestone Plan",
    ],
    icon: (
      <>
        <path d="M12 3l9 5-9 5-9-5z" />
        <path d="M3 13l9 5 9-5" />
        <path d="M3 18l9 5 9-5" />
      </>
    ),
    graphic: <GraphicFullStack />,
  },
  {
    id: "ui-ux-prototyping",
    num: "02",
    category: "Phase 02 · Week 1",
    title: "Interactive UI/UX Prototyping",
    description:
      "Design clean, conversion-focused interfaces and clickable user flows so you can review and approve every screen before heavy coding begins.",
    tags: [
      "Deliverable: Clickable Prototype",
      "Design System",
      "User Flow Sign-off",
      "Mobile-First Layout",
    ],
    icon: (
      <>
        <path d="M12 20l7-7-4-4-7 7-1 5z" />
        <path d="M14 7l3-3 4 4-3 3" />
      </>
    ),
    graphic: <GraphicUIUX />,
  },
  {
    id: "core-platform-build",
    num: "03",
    category: "Phase 03 · Weeks 2–3",
    title: "Core Platform & Mobile Build",
    description:
      "Engineer the production web application, backend APIs, role-based access, and mobile views in weekly, testable staging builds.",
    tags: [
      "Deliverable: Staging Environment",
      "Role-Based Auth",
      "Backend APIs",
      "Weekly Demo Builds",
    ],
    icon: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <circle cx="12" cy="18" r="1" />
      </>
    ),
    graphic: <GraphicMobile />,
  },
  {
    id: "ai-rag-wiring",
    num: "04",
    category: "Phase 04 · Week 3",
    title: "AI & Knowledge Retrieval Wiring",
    description:
      "Embed RAG document search, intelligent assistants, and automated triage directly into your app with source citations and strict guardrails.",
    tags: [
      "Deliverable: Live AI Assistant",
      "Document Vector Index",
      "Source Citations",
      "Prompt Guardrails",
    ],
    icon: (
      <>
        <rect x="4" y="8" width="16" height="11" rx="4" />
        <path d="M12 4v4M9 13h.01M15 13h.01M9 16.5h6" />
      </>
    ),
    graphic: <GraphicAI />,
  },
  {
    id: "workflow-integration",
    num: "05",
    category: "Phase 05 · Week 4",
    title: "Workflow & API Automation",
    description:
      "Connect webhooks, CRM syncs, automated email/SMS notifications, and background data pipelines so routine tasks run hands-free.",
    tags: [
      "Deliverable: Automated Pipelines",
      "Webhook Triggers",
      "Email & CRM Sync",
      "Zero Manual Entry",
    ],
    icon: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
    graphic: <GraphicAutomation />,
  },
  {
    id: "qa-launch-handover",
    num: "06",
    category: "Phase 06 · Launch & Handover",
    title: "QA, SEO & Production Launch",
    description:
      "Run end-to-end functional, security, and technical SEO audits (metadata, semantic markup, Core Web Vitals) before launching with full handover docs.",
    tags: [
      "Deliverable: Live Production App",
      "Technical SEO & Metadata",
      "Core Web Vitals",
      "End-to-End Test Suite",
      "Docs & Handover",
    ],
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    graphic: <GraphicQA />,
  },
];

export default function WhatIBuild() {
  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [scrollActiveIdx, setScrollActiveIdx] = useState<number | null>(null);
  const [cardTop, setCardTop] = useState<number>(180);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (index: number) => {
    setActiveIdx((current) => (current === index ? -1 : index));
  };

  const handleRowEnter = (idx: number, e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    setHoveredIdx(idx);
    setActiveIdx(-1);
    if (containerRef.current) {
      const cRect = containerRef.current.getBoundingClientRect();
      const rRect = e.currentTarget.getBoundingClientRect();
      const maxTop = Math.max(0, cRect.height - 470);
      const relativeTop = Math.min(Math.max(0, rRect.top - cRect.top), maxTop);
      setCardTop(relativeTop);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    setHoveredIdx(null);
  };

  // Scroll Choreography: Desktop only (>=768px); mobile uses click-only accordion to prevent scroll lag
  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        ticking = false;
        if (window.innerWidth < 768) {
          setScrollActiveIdx(null);
          return;
        }
        // If user is actively hovering over a row with mouse, hover takes priority
        if (hoveredIdx !== null) return;

        const container = containerRef.current;
        if (!container) return;

        const cRect = container.getBoundingClientRect();
        const vh = window.innerHeight;
        const focalY = vh * 0.46; // Natural reading focal line

        // Check if services container is within view range
        if (cRect.bottom < focalY - 120 || cRect.top > focalY + 120) {
          setScrollActiveIdx(null);
          return;
        }

        // Calculate scroll progress through the services container (0 to 1)
        const progress = Math.min(1, Math.max(0, (focalY - cRect.top) / Math.max(1, cRect.height)));
        const targetIdx = Math.min(SERVICES.length - 1, Math.floor(progress * SERVICES.length));

        setScrollActiveIdx(targetIdx);

        // Update floating card top position to align with active row
        const targetRow = rowsRef.current[targetIdx];
        if (targetRow) {
          const rRect = targetRow.getBoundingClientRect();
          const maxTop = Math.max(0, cRect.height - 470);
          const relativeTop = Math.min(Math.max(0, rRect.top - cRect.top), maxTop);
          setCardTop(relativeTop);
        }
      });
    };

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });
    updateOnScroll();

    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, [hoveredIdx]);

  const activeIndex = hoveredIdx !== null ? hoveredIdx : scrollActiveIdx;
  const currentService = activeIndex !== null ? SERVICES[activeIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="wib-section relative w-full py-20 sm:py-28 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-blue-100/30 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full relative z-10">
        {/* Standardized Section Head: Title Left, 2-line Description Right */}
        <div className="section-head mb-10 sm:mb-14">
          <h2>How I Work</h2>
          <p>
            A clear, step-by-step engineering process with weekly milestones and concrete deliverables.
          </p>
        </div>

        {/* Stable Full-Width Container (Layout does NOT shift on hover) */}
        <div
          ref={containerRef}
          className="wib-container"
          role="region"
          aria-label="Services and capabilities list"
        >
          {/* Main List */}
          <div className="wib-list" onMouseLeave={handleMouseLeave}>
            {SERVICES.map((s, idx) => {
              const isExpanded = activeIndex !== null ? activeIndex === idx : activeIdx === idx;

              return (
                <div
                  key={s.id}
                  ref={(el) => {
                    rowsRef.current[idx] = el;
                  }}
                  className={`wib-row ${isExpanded ? "is-open is-hovered" : ""}`}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggle(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(idx);
                    }
                  }}
                  onMouseEnter={(e) => handleRowEnter(idx, e)}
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
                      {/* Mobile graphic display inside accordion */}
                      <div className="wib-mobile-graphic" aria-hidden="true">
                        {s.graphic}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Floating 3D Tilt Card (Desktop only, tracks active row on scroll or hover) */}
          <div
            className={`wib-floating-card ${activeIndex !== null ? "is-visible" : "is-hidden"}`}
            style={{ top: `${cardTop}px` }}
            aria-hidden="true"
          >
            {currentService && (
              <div key={currentService.id} className="wib-tilt-card">
                <div className="wib-card-head">
                  <span className="wib-card-pill">{currentService.category}</span>
                  <span className="wib-card-num">{currentService.num}</span>
                </div>

                <div className="wib-card-graphic">
                  {currentService.graphic}
                </div>

                <div className="wib-card-foot">
                  <h4 className="wib-card-title">{currentService.title}</h4>
                  <p className="wib-card-desc">{currentService.description}</p>
                  <div className="wib-card-tags">
                    {currentService.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="wib-card-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
