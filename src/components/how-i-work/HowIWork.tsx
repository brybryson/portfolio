import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";

interface ProcessStep {
  n: string;
  k: string;
  t: string;
  ic: string;
  a: string;
  bg: string;
  bd: string;
  ph: string;
  h: string;
  d: string;
  ch: string[];
  o: string;
  v: [string, string, [string, string, number?][]];
  md: string;
  ac: string[];
  mo: string;
  mv: [string, string, number?][];
}

const STEPS: ProcessStep[] = [
  {
    n: "01",
    k: "Discover",
    t: "Discover & Understand",
    ic: "explore",
    a: "#EA6A2E",
    bg: "#FFEFE5",
    bd: "#FFD9C2",
    ph: "Requirement Analysis",
    h: "Uncovering Core Challenges",
    d: "I start by learning about your business, understanding your challenges, and identifying what you actually need to achieve measurable growth.",
    ch: ["Client Discussions", "Requirement Gathering", "Workflow Analysis", "Problem ID"],
    o: "A clear understanding of the core problem and defined project goals.",
    v: [
      "Discovery Dashboard",
      "Syncing Live",
      [
        [
          "Stakeholder Alignment · 10:42 AM",
          "“Our legacy checkout bottleneck drops 28% of mobile users during payment step.”",
        ],
        ["Core Requirement #01 · High Priority", "Sub-300ms page render & 1-click Apple Pay checkout flow."],
        ["Flow", "User Bottleneck → API Gateway → Conversion"],
      ],
    ],
    md: "I start by learning about your business, understanding your challenges, and identifying what you actually need to build a high-ROI solution.",
    ac: [
      "Client discussions & stakeholder interviews",
      "Requirement gathering & user stories",
      "Workflow & bottleneck analysis",
      "Problem statement definition",
      "Defining success metrics & project goals",
    ],
    mo: "A clear understanding of the core problem and defined, prioritized project goals.",
    mv: [
      [
        "Requirements Matrix · Verified",
        "“Map out core user checkout journey and eliminate 3 unnecessary authentication redirects.”",
      ],
      ["Primary Persona", "Enterprise Admin"],
      ["Target Latency", "< 200ms Render"],
    ],
  },
  {
    n: "02",
    k: "Plan",
    t: "Plan & Design",
    ic: "grid_view",
    a: "#1F9D6B",
    bg: "#E3F6EC",
    bd: "#BDE8D3",
    ph: "System Blueprint",
    h: "Architecting the Solution",
    d: "I translate business requirements into a practical solution by defining system structure, intuitive user experience, and technical approach.",
    ch: ["System Architecture", "UI/UX Wireframing", "Database Schema", "API Contracts"],
    o: "A defined roadmap, component specification, and technical execution direction.",
    v: [
      "Topology Schematic",
      "PostgreSQL + GraphQL",
      [
        ["Next.js App Client", "Edge SSR"],
        ["API Gateway & Auth", "JWT / OAuth2"],
        ["Primary Store", "PostgreSQL"],
        ["Cache Layer", "Redis Cluster"],
      ],
    ],
    md: "I translate requirements into a practical solution by defining the system structure, features, user experience, and technical architecture.",
    ac: [
      "System architecture schematic",
      "UI/UX wireframing & component specs",
      "Database schema design (PostgreSQL)",
      "REST / GraphQL API contract planning",
      "Project scope breakdown & sprint roadmap",
    ],
    mo: "A defined roadmap, interactive wireframe spec, and technical development direction.",
    mv: [
      ["Client UI Node (React/Next)", "Port 3000"],
      ["API Gateway & Auth Service", "Port 8080"],
      ["PostgreSQL Primary Cluster", "Port 5432"],
    ],
  },
  {
    n: "03",
    k: "Build",
    t: "Build & Integrate",
    ic: "code",
    a: "#2F6FE4",
    bg: "#E4EEFF",
    bd: "#C5D9FB",
    ph: "Full-Stack Development",
    h: "Full-Stack Implementation",
    d: "I develop the solution by unifying interface, backend logic, databases, webhooks, and AI automations into a resilient system.",
    ch: ["Frontend & Backend", "API Integrations", "AI LLM Pipeline", "Automated Workflows"],
    o: "A functional, integrated solution engineered directly around business workflows.",
    v: [
      "Application Integration Monitor",
      "99.98% Operational",
      [
        ["API Throughput", "4,820 req/s"],
        ["AI Latency", "142ms avg"],
        ["Stripe Payment Webhook", "HTTP 200 OK", 88],
        ["Sync · Protocols", "Active · OAuth2 · REST API · gRPC"],
      ],
    ],
    md: "I develop the solution by bringing together the interface, backend systems, databases, APIs, and automations needed to make everything work seamlessly.",
    ac: [
      "Frontend & backend engineering",
      "Web & mobile responsive development",
      "Third-party API & webhook integrations",
      "AI implementation & LLM pipelines",
      "Workflow automation & state handling",
    ],
    mo: "A functional, production-ready solution built strictly around your business requirements.",
    mv: [
      ["Integration Webhook Status", "100% Synced", 100],
      ["Stripe Webhooks", "OK"],
      ["OpenAI API", "140ms"],
      ["Build Command", "pnpm build --filter web"],
    ],
  },
  {
    n: "04",
    k: "Test",
    t: "Test & Refine",
    ic: "verified_user",
    a: "#7457E6",
    bg: "#EEE8FF",
    bd: "#D8CCFB",
    ph: "Quality Assurance",
    h: "Rigorously Verifying Reliability",
    d: "I verify functionality, eliminate edge-case bugs, and refine UX performance so the system behaves with uncompromising stability.",
    ch: ["Functional Testing", "API Validation", "Bug Fixing", "Usability Checks"],
    o: "A thoroughly tested, high-speed solution ready for production deployment.",
    v: [
      "QA Test Suite Console",
      "24 / 24 PASSED",
      [
        ["E2E Playwright Suite", "100% Verified", 100],
        ["Auth Token Refresh & Edge Session", "18ms"],
        ["Stripe Webhook Idempotency", "42ms"],
        ["Latency Threshold", "< 100ms · Zero Critical Defects"],
      ],
    ],
    md: "I verify functionality, identify edge-case issues, and refine the experience to ensure the system behaves reliably and meets agreed performance standards.",
    ac: [
      "End-to-end functional testing",
      "API payload & security validation",
      "Comprehensive bug fixing & edge-case patching",
      "Usability & responsiveness audits",
      "Performance tuning & Core Web Vitals optimization",
    ],
    mo: "A thoroughly tested, bug-free solution ready for production release.",
    mv: [
      ["Playwright E2E Runner", "24 / 24 Tests Passed", 100],
      ["Lighthouse Score", "99 / 100", 99],
    ],
  },
  {
    n: "05",
    k: "Deploy",
    t: "Deploy & Improve",
    ic: "rocket_launch",
    a: "#139C86",
    bg: "#DFF5F1",
    bd: "#B5E6DD",
    ph: "Release & Iteration",
    h: "Production Launch & Evolution",
    d: "I deploy the software into cloud infrastructure, provide team handover, and continuously optimize performance based on real usage data.",
    ch: ["Cloud Deployment", "Environment Config", "Documentation & Handover", "Telemetry Cycle"],
    o: "A live, scalable production system engineered to adapt and scale with growth.",
    v: [
      "Vercel / AWS Cluster",
      "v1.0.0 PRODUCTION LIVE",
      [
        ["Global Edge Deployment", "32 Edge Nodes · 100% Healthy"],
        ["Feedback Loop Optimization", "+18% Efficiency"],
        ["Analytics → Insights → Continuous Patching", "Auto-scaling Enabled"],
        ["Deployment Speed", "42s build"],
      ],
    ],
    md: "I prepare the solution for deployment, assist with live implementation, and make continuous improvements based on analytics and evolving business needs.",
    ac: [
      "Production cloud deployment & CI/CD",
      "Environment configuration & SSL security",
      "Technical documentation & team handover",
      "Post-launch monitoring & alert triggers",
      "Feedback-driven feature improvements",
    ],
    mo: "A deployed, live solution that continues evolving smoothly with business scale.",
    mv: [
      ["Release v1.0.0 Live · Automated GitHub Action Deploy", "32 Region CDN"],
      ["Uptime SLA", "99.99%"],
    ],
  },
];

export function HowIWork({
  hideHeader = false,
  hideCta = false,
}: {
  hideHeader?: boolean;
  hideCta?: boolean;
} = {}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalStep, setModalStep] = useState<number | null>(null);
  const [cardStyles, setCardStyles] = useState<
    { transform: string; opacity: number; paddingBottom: string }[]
  >([]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Scroll choreography for sticky deck
  useEffect(() => {
    const handleScroll = () => {
      const sec = sectionRef.current;
      const stage = stageRef.current;
      if (!sec || !stage) return;

      const totalScrollable = sec.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / totalScrollable));
      const active = Math.min(4, Math.floor(progress * 5));
      setActiveIndex(active);

      const stageHeight = stage.offsetHeight;
      const rem = 4 - active;
      const tabHeight = 44;

      const newStyles = STEPS.map((_, i) => {
        let y = 0;
        let s = 1;
        let o = 1;

        if (i < active) {
          const k = active - i;
          y = -k * 10;
          s = 1 - k * 0.03;
          o = 0.75;
        } else if (i > active) {
          y = stageHeight - (rem - (i - active) + 1) * tabHeight;
        }

        return {
          transform: `translateY(${y}px) scale(${s})`,
          opacity: o,
          paddingBottom: i === active ? `${rem * tabHeight}px` : "0px",
        };
      });

      setCardStyles(newStyles);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalStep === null) return;
      if (e.key === "Escape") {
        setModalStep(null);
      } else if (e.key === "ArrowRight") {
        setModalStep((prev) => (prev !== null ? ((prev % 5) + 1) : 1));
      } else if (e.key === "ArrowLeft") {
        setModalStep((prev) => (prev !== null ? (((prev - 2 + 5) % 5) + 1) : 5));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalStep]);

  // Jump to step
  const jumpTo = (stepNum: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const totalScrollable = sec.offsetHeight - window.innerHeight;
    const targetY = sec.offsetTop + ((stepNum - 0.5) / 5) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const currentModal = modalStep !== null ? STEPS[modalStep - 1] : null;

  return (
    <div className="min-h-screen bg-white text-[#0f172a] font-sans antialiased flex flex-col relative selection:bg-black selection:text-white">
      {/* ================= USER SPECIFIED HEADER NAVBAR ================= */}
      {!hideHeader && (
        <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6">
          <div className="max-w-6xl mx-auto h-14 pl-4 pr-2 rounded-full bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,.15)] flex items-center justify-between gap-4">
            <Link to="/home" className="flex items-center gap-2.5 shrink-0">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#881337] via-[#e11d48] to-[#fb7185] grid place-items-center shadow-sm">
                <svg
                  className="w-4 h-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </span>
              <span className="text-sm font-bold tracking-tight uppercase">Bryant Melliza</span>
              <span className="hidden lg:inline text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
                Engineering Process
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link className="nl" to="/home">
                Work
              </Link>
              <Link className="nl" to="/old-v2/services">
                Solutions
              </Link>
              <Link className="nl" to="/home">
                Technologies
              </Link>
              <a className="nl font-semibold text-slate-900" href="#process-section">
                Methodology
              </a>
              <Link className="nl" to="/old-v2/experience">
                About
              </Link>
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => jumpTo(1)}
                className="inline-flex items-center gap-1.5 bg-black text-white text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full hover:bg-neutral-800 transition shadow-sm"
                type="button"
              >
                Explore Deck{" "}
                <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>
                  arrow_downward
                </span>
              </button>
            </div>
          </div>
        </header>
      )}

      {/* ================= INTRO HERO SECTION ================= */}
      <section className="relative bg-white pt-28 sm:pt-32 pb-14 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#bfdbfe]/30 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/4 -right-32 w-[28rem] h-[28rem] rounded-full bg-[#fed7aa]/25 blur-[120px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-10">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-xs font-semibold text-slate-400 tabular-nums">01</span>
            <span className="text-[11px] font-medium uppercase tracking-[.14em] text-slate-500">
              Process
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-slate-200 to-transparent" />
            <span className="hidden sm:block text-xs text-slate-400">
              Scroll down to reveal folder stack • Click any card for full inspect
            </span>
          </div>

          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/80 border border-slate-200 text-xs font-semibold text-slate-600 mb-6 shadow-xs">
              End-to-End Product Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5">
              From Vision to Production Software with{" "}
              <span className="process-hl">Precision Engineering</span>.
            </h1>
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              A structured 5-phase methodology designed to clarify requirements, architect
              resilient systems, and deliver high-performance applications.
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              {STEPS.map((s) => (
                <button
                  key={s.n}
                  onClick={() => jumpTo(parseInt(s.n, 10))}
                  className="process-jp"
                  type="button"
                >
                  <i style={{ background: s.a }} />
                  {s.n} {s.k}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= STICKY STACKED DECK SECTION ================= */}
      <section
        id="process-section"
        ref={sectionRef}
        className="relative w-full h-[480vh] bg-[#f8fafc] border-y border-slate-200/70"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col px-4 sm:px-8 pt-20 pb-3">
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#e0f2fe]/60 blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] rounded-full bg-[#f3e8ff]/50 blur-[130px] pointer-events-none" />

          {/* Progress Tracker Pill */}
          <div className="relative w-full max-w-6xl mx-auto flex justify-center z-10">
            <div className="px-4 py-2 rounded-full bg-white/90 border border-slate-200 shadow-xs flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                {STEPS.map((s, i) => (
                  <button
                    key={s.n}
                    onClick={() => jumpTo(parseInt(s.n, 10))}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === activeIndex
                        ? "w-10 bg-slate-900"
                        : i < activeIndex
                        ? "w-6 bg-slate-400"
                        : "w-6 bg-slate-200"
                    }`}
                    title={s.t}
                    type="button"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#2563EB]" style={{ fontSize: "15px" }}>
                  layers
                </span>
                <span>STEP 0{activeIndex + 1} / 05</span>
              </span>
            </div>
          </div>

          {/* Cards Stage Container */}
          <div ref={stageRef} className="relative w-full max-w-6xl mx-auto flex-1 min-h-0 mt-4">
            {STEPS.map((s, i) => {
              const style = cardStyles[i] || {
                transform: "translateY(0px) scale(1)",
                opacity: 1,
                paddingBottom: "0px",
              };
              const toneVars = {
                "--a": s.a,
                "--t": s.bg,
                "--b": s.bd,
                "--pb": style.paddingBottom,
              } as React.CSSProperties;

              return (
                <article
                  key={s.n}
                  onClick={() => (i === activeIndex ? setModalStep(i + 1) : jumpTo(i + 1))}
                  className="process-card"
                  style={{
                    ...toneVars,
                    transform: style.transform,
                    opacity: style.opacity,
                    zIndex: i + 1,
                  }}
                >
                  {/* Card Top Lip */}
                  <div className="process-lip">
                    <div className="flex items-center gap-3">
                      <span className="process-sb">{s.n}</span>
                      <b>{s.t}</b>
                    </div>
                    <span className="hidden sm:inline text-xs font-medium text-slate-400">
                      Click to Inspect →
                    </span>
                  </div>

                  {/* Card Content Body */}
                  <div className="process-cb">
                    <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-stretch min-h-full">
                      {/* Left Details Column */}
                      <div
                        className={`md:col-span-5 ${
                          i % 2 ? "md:order-2" : ""
                        } flex flex-col justify-center gap-5`}
                      >
                        <span className="process-ph">
                          Phase {s.n} // {s.ph}
                        </span>
                        <h4 className="text-3xl lg:text-[40px] font-extrabold tracking-tight leading-[1.1]">
                          {s.h}
                        </h4>
                        <p className="text-slate-500 text-base lg:text-lg leading-relaxed">{s.d}</p>
                        <div className="flex flex-wrap gap-2">
                          {s.ch.map((c) => (
                            <span key={c} className="process-ch">
                              {c}
                            </span>
                          ))}
                        </div>
                        <div className="process-oc">
                          <span className="material-symbols-outlined">check_circle</span>
                          <div>
                            <b className="text-slate-900">Key Outcome:</b> {s.o}
                          </div>
                        </div>
                      </div>

                      {/* Right Visualizer Column */}
                      <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : ""} hidden md:block`}>
                        <div className="process-vb">
                          <span className="process-tl">
                            <span className="material-symbols-outlined">{s.ic}</span>
                          </span>
                          <div className="process-pn">
                            <div className="flex justify-between items-center gap-3 pb-3 mb-3 border-b border-slate-200 text-xs text-slate-500">
                              <span className="flex items-center gap-2">
                                <i className="w-2 h-2 rounded-full" style={{ background: s.a }} />
                                {s.v[0]}
                              </span>
                              <span className="font-semibold text-right" style={{ color: s.a }}>
                                {s.v[1]}
                              </span>
                            </div>
                            <div className="grid gap-2">
                              {s.v[2].map(([k, val, barPercent], rowIdx) => (
                                <div key={rowIdx} className="process-rw">
                                  <div
                                    className={`flex ${
                                      val.length > 40
                                        ? "flex-col gap-1"
                                        : "justify-between items-center gap-3"
                                    }`}
                                  >
                                    <small>{k}</small>
                                    <b>{val}</b>
                                  </div>
                                  {barPercent ? (
                                    <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden mt-2">
                                      <i
                                        className="block h-full rounded-full"
                                        style={{ width: `${barPercent}%`, background: s.a }}
                                      />
                                    </div>
                                  ) : null}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Footer Controls */}
          <div className="relative w-full max-w-6xl mx-auto flex items-center justify-between pt-3 text-xs text-slate-400">
            <span className="hidden sm:inline">Click any card top lip to navigate directly</span>
            <span className="flex items-center gap-1.5 text-[#E85D2A] font-medium">
              <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>
                touch_app
              </span>
              Interactive Mode Active
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-slate-900 transition flex items-center gap-1 cursor-pointer"
              type="button"
            >
              Back to Top{" "}
              <span className="material-symbols-outlined" style={{ fontSize: "13px" }}>
                arrow_upward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ================= OUTRO CTA SECTION ================= */}
      {!hideCta && (
        <section id="contact" className="relative bg-white py-20 px-5 sm:px-10 overflow-hidden">
          <div className="absolute bottom-0 left-1/3 w-[30rem] h-[30rem] rounded-full bg-[#fbcfe8]/25 blur-[120px] pointer-events-none" />
          <div className="relative max-w-4xl mx-auto text-center p-8 sm:p-14 rounded-[32px] bg-white border border-slate-200 shadow-[0_22px_45px_-20px_rgba(15,23,42,.18)]">
            <span className="inline-block px-3.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-500 mb-5">
              Ready to build?
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Let’s Execute Your Next Software Milestone.
            </h2>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto mb-8">
              Whether starting from step 1 requirement discovery or scaling an existing system, I
              bring structured engineering clarity.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setModalStep(1)}
                className="px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-neutral-800 transition shadow-md cursor-pointer"
                type="button"
              >
                Start Step 01 Discovery
              </button>
              <a
                href="mailto:bryantiversonmelliza03@gmail.com"
                className="px-6 py-3 rounded-full bg-white border border-slate-300 text-sm font-semibold hover:bg-slate-50 transition"
              >
                Schedule Call
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ================= MODAL FULL INSPECT ================= */}
      {currentModal ? (
        <div
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#f8fafc] animate-in fade-in duration-200"
          style={
            {
              "--a": currentModal.a,
              "--t": currentModal.bg,
              "--b": currentModal.bd,
            } as React.CSSProperties
          }
        >
          {/* Modal Header */}
          <div className="sticky top-0 z-10 px-5 sm:px-8 py-3 bg-white/90 backdrop-blur border-b border-slate-200 flex items-center justify-between gap-3 shadow-xs">
            <button
              onClick={() => setModalStep(null)}
              className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
              type="button"
            >
              <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>
                arrow_back
              </span>
              Back to Process Deck
            </button>

            <div className="flex items-center gap-2">
              <span
                className="process-sb px-3 py-1 rounded-full text-xs"
                style={{ background: currentModal.bg }}
              >
                STEP {currentModal.n}
              </span>
              <span className="hidden sm:inline font-bold text-sm text-slate-800">
                {currentModal.t}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                aria-label="Previous step"
                onClick={() => setModalStep(((modalStep! - 2 + 5) % 5) + 1)}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-50 grid place-items-center transition cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                aria-label="Next step"
                onClick={() => setModalStep((modalStep! % 5) + 1)}
                className="w-9 h-9 rounded-full bg-black text-white hover:bg-neutral-800 grid place-items-center transition cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
              <button
                aria-label="Close"
                onClick={() => setModalStep(null)}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-50 grid place-items-center transition cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="max-w-6xl w-full mx-auto p-6 sm:p-10 my-auto grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: currentModal.a }}
                >
                  Phase {currentModal.n} // In-Depth Inspection
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
                  {currentModal.t}
                </h2>
                <p className="text-slate-500 text-base sm:text-lg leading-relaxed">
                  {currentModal.md}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-medium tracking-[.14em] text-slate-500 uppercase">
                  Core Activities &amp; Deliverables
                </h3>
                <div className="grid gap-2">
                  {currentModal.ac.map((a, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-700 p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs"
                    >
                      <span
                        className="material-symbols-outlined"
                        style={{ color: currentModal.a, fontSize: "18px" }}
                      >
                        check
                      </span>
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="p-5 rounded-2xl"
                style={{ background: currentModal.bg, border: `1px solid ${currentModal.bd}` }}
              >
                <div
                  className="text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: currentModal.a }}
                >
                  Guaranteed Outcome
                </div>
                <div className="text-sm font-semibold text-slate-800">{currentModal.mo}</div>
              </div>
            </div>

            {/* Right Interactive Visualizer Column */}
            <div className="lg:col-span-6">
              <div className="process-vb" style={{ minHeight: "440px" }}>
                <span className="process-tl">
                  <span className="material-symbols-outlined">{currentModal.ic}</span>
                </span>
                <div className="process-pn">
                  <div className="flex justify-between items-center gap-3 pb-3 mb-3 border-b border-slate-200 text-xs text-slate-500">
                    <span className="flex items-center gap-2">
                      <i className="w-2 h-2 rounded-full" style={{ background: currentModal.a }} />
                      Expanded Interactive Visualizer
                    </span>
                    <span className="font-semibold text-right" style={{ color: currentModal.a }}>
                      Live State
                    </span>
                  </div>
                  <div className="grid gap-2">
                    {currentModal.mv.map(([k, val, barPercent], rowIdx) => (
                      <div key={rowIdx} className="process-rw">
                        <div
                          className={`flex ${
                            val.length > 40
                              ? "flex-col gap-1"
                              : "justify-between items-center gap-3"
                          }`}
                        >
                          <small>{k}</small>
                          <b>{val}</b>
                        </div>
                        {barPercent ? (
                          <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden mt-2">
                            <i
                              className="block h-full rounded-full"
                              style={{ width: `${barPercent}%`, background: currentModal.a }}
                            />
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
