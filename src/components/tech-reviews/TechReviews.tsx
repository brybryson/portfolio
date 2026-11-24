import { useState, useEffect, useRef, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { PROJECTS } from "@/data/projects";

interface TechItem {
  id: string;
  name: string;
  cat: string;
  desc: string;
  companions: string;
  bgClass: string;
  dotColor: string;
  tooltipLabel?: string;
  icon: ReactNode;
}

export function TechReviews() {
  const [currentCategory, setCurrentCategory] = useState("all");
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeMethodologyStep, setActiveMethodologyStep] = useState(0);
  const [selectedInquiryScope, setSelectedInquiryScope] = useState("Full-Stack Web App");
  const [inquiryCopied, setInquiryCopied] = useState(false);

  const statsRef = useRef<HTMLElement | null>(null);
  const [stats, setStats] = useState({ clients: 1, systems: 1, years: 1 });

  const methodologySteps = [
    {
      num: "01",
      title: "Discover & Understand",
      kicker: "Requirement Analysis & Alignment",
      desc: "Deep-dive into business workflows, operational bottlenecks, and measurable ROI targets to define crystal-clear project requirements.",
      activities: [
        "Stakeholder alignment & user persona interviews",
        "Workflow bottleneck & friction audit",
        "Technical scope definition & metric targets",
        "Defensive feasibility & risk assessment",
      ],
      outcome: "Validated Requirements Matrix & Engineering Roadmap",
      codeLabel: "DISCOVERY_SPEC.YAML",
      artifactPreview: [
        { label: "Target Latency", val: "< 800ms End-to-End" },
        { label: "Critical Bottleneck", val: "Manual Paperwork Intake (-80%)" },
        { label: "Primary Persona", val: "Enterprise Clinic & Admin" },
        { label: "Status", val: "100% Scope Approved" },
      ],
    },
    {
      num: "02",
      title: "Plan & Architect",
      kicker: "System Topology & API Contracts",
      desc: "Translate business requirements into a resilient full-stack architecture, database schemas, edge-rendering strategies, and UI/UX component blueprints.",
      activities: [
        "System architecture & edge deployment schema",
        "PostgreSQL database schema & indexing",
        "Strict TypeScript & Zod contract definitions",
        "Interactive UI/UX component specifications",
      ],
      outcome: "High-Confidence Architecture Blueprint & Data Models",
      codeLabel: "SYSTEM_TOPOLOGY.TS",
      artifactPreview: [
        { label: "Frontend Engine", val: "Next.js 15 / TanStack Start" },
        { label: "Primary Store", val: "Supabase (PostgreSQL 16)" },
        { label: "AI Orchestration", val: "Groq SDK / Gemini RAG" },
        { label: "Auth & Security", val: "RBAC + JWT + Pre-flight Sanitizers" },
      ],
    },
    {
      num: "03",
      title: "Engineer & Integrate",
      kicker: "Full-Stack Development & AI Workflows",
      desc: "Build high-performance web applications, autonomous automation pipelines, real-time database locks, and sub-second AI conversational agents.",
      activities: [
        "Atomic database transactions & concurrency locks",
        "Autonomous multi-stage workflow pipelines (n8n)",
        "Canvas 0ms ArrayBuffer stream optimization",
        "Zero-friction payment & receipt dispatch logic",
      ],
      outcome: "Production-Grade Codebase with Zero Tech Debt",
      codeLabel: "PIPELINE_ENGINE.TS",
      artifactPreview: [
        { label: "Booking Locks", val: "Atomic DB Mutex (0 Conflicts)" },
        { label: "AI Search Stream", val: "Groq LLaMA 3.3 70B (<800ms)" },
        { label: "Receipt Pipeline", val: "100% Automated Nodemailer" },
        { label: "Type Safety", val: "TypeScript 5.8 Strict Mode" },
      ],
    },
    {
      num: "04",
      title: "Test & Refine",
      kicker: "Automated QA & Visual Regression",
      desc: "Execute rigorous end-to-end testing, visual regression suites, load benchmarking, and cross-browser verification before touching production.",
      activities: [
        "Automated Playwright E2E integration test suites",
        "Defensive SQL injection & XSS sanitization checks",
        "Core Web Vitals & mobile rendering audits",
        "Stress testing concurrent appointment locks",
      ],
      outcome: "100% Playwright Test Pass Rate & Zero Regressions",
      codeLabel: "PLAYWRIGHT_SUITE.SPEC.TS",
      artifactPreview: [
        { label: "Playwright E2E", val: "32/32 Tests Passing (100%)" },
        { label: "Flaky Tests", val: "0 Detected" },
        { label: "Accessibility (a11y)", val: "WCAG 2.1 AA Compliant" },
        { label: "Performance", val: "99+ Lighthouse Mobile & Desktop" },
      ],
    },
    {
      num: "05",
      title: "Deploy & Scale",
      kicker: "CI/CD & Real-Time Telemetry",
      desc: "Roll out to edge production networks with zero downtime, instant DNS switchover, and unified telemetry with automated diagnostic alerts.",
      activities: [
        "Automated GitHub Actions CI/CD to Vercel Edge",
        "Slack alert routing for system anomalies",
        "Real-time database backup & failover protocols",
        "Post-launch telemetry & continuous optimization",
      ],
      outcome: "Resilient 99.9% Uptime Production System with Zero Silent Failures",
      codeLabel: "TELEMETRY_DASHBOARD.JSON",
      artifactPreview: [
        { label: "Deployment", val: "Vercel Global Edge Network" },
        { label: "Silent Failures", val: "0% via Slack Diagnostics" },
        { label: "Database Health", val: "Optimal Connection Pool" },
        { label: "Uptime SLA", val: "99.98% Monitored 24/7" },
      ],
    },
  ];

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 1450;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setStats({
                clients: Math.round(1 + (8 - 1) * eased),
                systems: Math.round(1 + (18 - 1) * eased),
                years: Math.round(1 + (2 - 1) * eased),
              });
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcut Escape to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedTech(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const categories = [
    { id: "all", label: "All Technologies", icon: "apps" },
    { id: "languages", label: "Languages", icon: "code" },
    { id: "frontend", label: "Frontend", icon: "view_quilt" },
    { id: "backend", label: "Backend & Runtime", icon: "terminal" },
    { id: "databases", label: "Databases & ORM", icon: "database" },
    { id: "ai", label: "AI & Machine Learning", icon: "psychology" },
    { id: "automation", label: "Automation & Integrations", icon: "bolt" },
    { id: "testing", label: "Testing Tools", icon: "verified" },
    { id: "devops", label: "DevOps & Deployment", icon: "cloud_sync" },
    { id: "design", label: "Design & Dev Tools", icon: "design_services" },
  ];

  const testimonials = [
    {
      quote:
        "Thank you po we were able to defend our capstone project, kuya Bryant. The Kiosk works as intended and all the external components that is connected through bluetooth is working as well.",
      author: "Gelo Bernardo",
      role: "HSO-TAP · IoT Integration & Kiosk Development",
      initials: "GB",
      gradient: "from-[#3178c6] to-[#0284c7]",
    },
    {
      quote: "Defended! Thank You!",
      author: "Riggie Dolor Serva",
      role: "GrainRise",
      initials: "RS",
      gradient: "from-[#881337] to-[#e11d48]",
    },
    {
      quote: "Thank you, Bryant Iverson, this looks good and exciting!",
      author: "WTA Group of Companies",
      role: "AgoraMart (Mobile App)",
      initials: "WG",
      gradient: "from-[#059669] to-[#10b981]",
    },
  ];

  const resetAll = () => {
    setCurrentCategory("all");
  };

  const isMatched = (item: TechItem) => {
    return currentCategory === "all" || item.cat === currentCategory;
  };

  return (
    <div className="min-h-screen bg-white text-[#1b1c1c] font-sans antialiased flex flex-col relative selection:bg-black selection:text-white">
      {/* SVG Symbol Definitions */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="bm-full" viewBox="350 150 320 470">
            <defs>
              <linearGradient id="bm-g" x1="380" y1="170" x2="640" y2="600" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#5FBDFF" />
                <stop offset="0.35" stopColor="#2A86FF" />
                <stop offset="1" stopColor="#1B55E0" />
              </linearGradient>
              <linearGradient id="bm-f" x1="380" y1="494" x2="470" y2="590" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#D4EEFF" />
                <stop offset="1" stopColor="#8CCBFF" />
              </linearGradient>
            </defs>
            <path
              fill="url(#bm-g)"
              d="M370 175 H434 A36 36 0 0 1 470 211 V345 H520 A122.5 122.5 0 0 1 520 590 H480 Q466 590 456 580 L370 494 Z"
            />
            <path
              fill="url(#bm-f)"
              d="M370 494 H420 Q462 494 462 536 V566 Q462 588 480 590 Q466 590 456 580 Z"
            />
          </symbol>
          <symbol id="bm-white" viewBox="350 150 320 470">
            <path
              fill="#fff"
              d="M370 175 H434 A36 36 0 0 1 470 211 V345 H520 A122.5 122.5 0 0 1 520 590 H480 Q466 590 456 580 L370 494 Z"
            />
            <path
              fill="#1F6BFF"
              fillOpacity="0.55"
              d="M370 494 H420 Q462 494 462 536 V566 Q462 588 480 590 Q466 590 456 580 Z"
            />
          </symbol>
          <symbol id="cube" viewBox="0 0 100 110">
            <polygon points="50,0 100,27 50,54 0,27" fill="#dcecff" fillOpacity=".34" />
            <polygon points="0,27 50,54 50,110 0,83" fill="#7db4ff" fillOpacity=".2" />
            <polygon points="100,27 50,54 50,110 100,83" fill="#3d8bff" fillOpacity=".34" />
            <path
              d="M0 27 50 0l50 27v56l-50 27L0 83Z M0 27l50 27 50-27M50 54v56"
              fill="none"
              stroke="#fff"
              strokeOpacity=".18"
            />
          </symbol>
        </defs>
      </svg>

      {/* ================= HERO SECTION (FROM BRYANT-HERO-FOOTER.HTML) ================= */}
      <section className="hero" id="top">
        <div className="atmosphere" aria-hidden="true">
          <div className="stars" />
          <i className="beam b1" />
          <i className="beam b2" />
          <i className="beam b3" />
          <i className="beam b4" />
        </div>
        <div className="glow" aria-hidden="true" />
        <div className="shell nav-wrap">
          <nav className="nav" aria-label="Main navigation">
            <a className="brand" href="#top" aria-label="Bryant Melliza — home">
              <svg className="brand-logo" viewBox="0 0 320 470" aria-hidden="true">
                <use href="#bm-full" width="320" height="470" />
              </svg>
            </a>
            <div className="nav-links">
              <a href="#case-study">Case Study</a>
              <a href="#how-i-work">Methodology</a>
              <a href="#stack">Technologies</a>
              <a href="#projects">Projects</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact-inquiry">Contact</a>
            </div>
            <span className="nav-spacer" aria-hidden="true" />
          </nav>
        </div>
        <div className="hero-copy">
          <div className="announcement fade-in">
            <span className="new">HELLO</span>
            <span>Thoughtful technology. Practical solutions.</span>
            <span aria-hidden="true">→</span>
          </div>
          <h1 className="fade-in delay1">
            <span>Building digital solutions,</span>
            <br />
            <em>powered by innovation.</em>
          </h1>
          <p className="sub fade-in delay2">
            I build web applications, mobile experiences, intelligent systems, and business automations that help businesses simplify operations and work smarter.
          </p>
          <div className="hero-actions fade-in delay3">
            <a className="hero-action-primary" href="#case-study">
              Explore My Work <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-action-secondary" href="#contact-inquiry">
              Let&apos;s Talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= STATS SECTION ================= */}
      <section ref={statsRef} className="stats-section" aria-label="Portfolio highlights">
        <div className="stats-inner">
          <div className="stat-item">
            <strong className="stat-number">{stats.clients}+</strong>
            <span className="stat-label">Clients</span>
          </div>
          <div className="stat-item">
            <strong className="stat-number">{stats.systems}+</strong>
            <span className="stat-label">Systems Shipped</span>
          </div>
          <div className="stat-item">
            <strong className="stat-number">{stats.years}+ years</strong>
            <span className="stat-label">Experience</span>
          </div>
        </div>
      </section>

      {/* ================= WHAT I HELP BUSINESSES OVERCOME ================= */}
      <section className="next-section" id="solutions">
        <div className="next-inner">
          <div>
            <div className="section-kicker">WHAT I HELP BUSINESSES OVERCOME</div>
            <h2>
              Technology should solve problems, <em>not create more.</em>
            </h2>
            <p className="next-copy">
              I help businesses simplify operations, connect disconnected systems, and create better digital experiences through practical technology solutions.
            </p>
          </div>
          <div className="proof">
            <div className="proof-card">
              <div className="proof-icon">↗</div>
              <strong>Build</strong>
              <span>Purpose-built digital products</span>
            </div>
            <div className="proof-card">
              <div className="proof-icon">✳</div>
              <strong>Connect</strong>
              <span>Systems that work together</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRIORITY 3: FEATURED CASE STUDY ================= */}
      <section id="case-study" className="relative w-full py-20 bg-[#f8fafc] border-y border-slate-200/80 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[32rem] h-[32rem] rounded-full bg-[#bfdbfe]/25 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-[#e0f2fe]/40 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0067f0] text-xs font-bold uppercase tracking-widest mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flagship Case Study · Priority Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#09244b] tracking-tight leading-tight">
              Lumina Dental Studio — Smart Healthcare Suite
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
              An enterprise healthcare platform uniting a high-converting Next.js 15 patient booking &amp; administrative portal with an 8-workflow autonomous clinical RAG engine.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Visual Canvas (macOS window preview) */}
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50 px-4 py-3 text-xs text-slate-500 font-mono">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="ml-2 font-medium">luminadentalcarestudio.vercel.app</span>
                </div>
                <span className="text-[#10b981] font-semibold flex items-center gap-1.5 text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                  LIVE IN PRODUCTION
                </span>
              </div>
              <div className="relative bg-slate-900 p-2 sm:p-3 overflow-hidden">
                <img
                  src="/automation/LUMINA WORKFLOW (PORTFOLIO)/LUMINA WEBSITE .png"
                  alt="Lumina Dental Studio Healthcare Suite"
                  className="w-full h-auto object-contain rounded-lg shadow-md max-h-[420px]"
                />
              </div>
              <div className="p-5 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
                    Next.js 15
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold">
                    n8n AI Engine
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-semibold">
                    pgvector
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://luminadentalcarestudio.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-sm"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
                  >
                    <span>Case Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Architecture Details Column */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  <span>Engine 01 · Patient &amp; Staff Web Suite</span>
                </div>
                <h3 className="text-lg font-bold text-[#09244b]">Frame-Accurate Booking Funnel</h3>
                <p className="text-slate-600 text-xs leading-relaxed mt-1.5">
                  Engineered dynamic 4-step intake validation with atomic PostgreSQL schedule locking eliminating 100% of conflicting appointments, powered by HTML5 Canvas WebP streaming API for 0ms frame-accurate animation.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Intake Paperwork: <strong className="text-emerald-600 font-bold">-80%</strong></span>
                  <span>Conflicts: <strong className="text-blue-600 font-bold">0 Double-bookings</strong></span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                  <Bot className="w-4 h-4 text-emerald-600" />
                  <span>Engine 02 · Autonomous Clinical RAG Engine</span>
                </div>
                <h3 className="text-lg font-bold text-[#09244b]">8-Workflow Clinical Orchestration</h3>
                <p className="text-slate-600 text-xs leading-relaxed mt-1.5">
                  Autonomous clinical pipeline in n8n integrating Google Gemini 1.5, Supabase pgvector (768-dim), and Slack Block Kit alert routing for sub-3 second instant allergy triage to surgical teams with zero silent failures.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Allergy Triage: <strong className="text-emerald-600 font-bold">&lt;3s Direct Alert</strong></span>
                  <span>Pipelines: <strong className="text-purple-600 font-bold">8 Automated</strong></span>
                </div>
              </div>

              {/* 4-Item Metrics Strip */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-center">
                  <strong className="block text-2xl font-extrabold text-blue-700 tracking-tight">-80%</strong>
                  <span className="text-[11px] font-medium text-blue-900/80 uppercase tracking-wide">Intake Overhead</span>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 text-center">
                  <strong className="block text-2xl font-extrabold text-emerald-700 tracking-tight">&lt;3s</strong>
                  <span className="text-[11px] font-medium text-emerald-900/80 uppercase tracking-wide">Critical Triage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PRIORITY 4: HOW I WORK (METHODOLOGY) ================= */}
      <section id="how-i-work" className="relative w-full py-20 bg-white border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-widest mb-3">
              <Workflow className="w-3.5 h-3.5 text-blue-600" />
              <span>04 // Engineering Methodology</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#09244b] tracking-tight leading-tight">
              From Vision to Production Software with Precision Engineering.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
              A structured 5-phase methodology designed to clarify requirements, architect resilient systems, and deliver high-performance applications.
            </p>
          </div>

          {/* Stepper Stage Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
            {methodologySteps.map((step, idx) => (
              <button
                key={step.num}
                onClick={() => setActiveMethodologyStep(idx)}
                type="button"
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeMethodologyStep === idx
                    ? "bg-[#09244b] text-white shadow-md scale-105"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                    activeMethodologyStep === idx ? "bg-blue-500 text-white" : "bg-slate-300 text-slate-700"
                  }`}
                >
                  {step.num}
                </span>
                <span>{step.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          {/* Active Stage Interactive Showcase Card */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Scope, Activities & Measurable Outcome */}
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-blue-100 text-blue-800">
                    STAGE {methodologySteps[activeMethodologyStep].num}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {methodologySteps[activeMethodologyStep].kicker}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#09244b] tracking-tight">
                  {methodologySteps[activeMethodologyStep].title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {methodologySteps[activeMethodologyStep].desc}
                </p>

                <div className="mt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2.5">
                    Key Execution Activities
                  </span>
                  <ul className="grid grid-cols-1 gap-2">
                    {methodologySteps[activeMethodologyStep].activities.map((act) => (
                      <li key={act} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200/80 flex items-center gap-3">
                  <Zap className="w-5 h-5 text-amber-500 shrink-0" />
                  <div className="text-xs">
                    <span className="font-bold text-slate-900 block">Deliverable Outcome:</span>
                    <span className="text-slate-600">{methodologySteps[activeMethodologyStep].outcome}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: High-Contrast Technical Artifact Preview */}
              <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-800 bg-[#06152e] text-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 bg-[#040e1f] px-4 py-3 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="text-slate-300 ml-2 font-bold">{methodologySteps[activeMethodologyStep].codeLabel}</span>
                  </div>
                  <span className="text-blue-400 font-bold text-[11px]">● ACTIVE ARTIFACT</span>
                </div>
                <div className="p-6 flex flex-col gap-3 font-mono text-xs">
                  <div className="text-slate-400 text-[11px] border-b border-slate-800 pb-2">
                    // Verification Telemetry &amp; System Deliverable
                  </div>
                  {methodologySteps[activeMethodologyStep].artifactPreview.map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                      <span className="text-slate-400">{item.label}</span>
                      <span className="text-emerald-400 font-semibold">{item.val}</span>
                    </div>
                  ))}
                  <div className="mt-3 pt-2 text-[11px] text-blue-300/80 flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    <span>Validated against production deployment requirements.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="w-full bg-white flex-1 flex flex-col">
        {/* Technologies Cloud Section */}
        <section
          id="stack"
          className="relative w-full pt-16 sm:pt-20 pb-8 bg-white flex flex-col overflow-hidden"
        >
          {/* Ambient Pastel Glows */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#bfdbfe]/30 blur-[100px] pointer-events-none" />
          <div className="absolute top-1/4 -right-32 w-[28rem] h-[28rem] rounded-full bg-[#fed7aa]/25 blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-24 left-1/3 w-[30rem] h-[30rem] rounded-full bg-[#fbcfe8]/25 blur-[120px] pointer-events-none" />

          {/* Center Dynamic Cloud Stage */}
          <div className="flex-1 flex flex-col items-center justify-start px-3 sm:px-6 lg:px-10 py-4 relative">
            {/* Title & Subtitle */}
            <div className="text-center max-w-2xl mx-auto z-10 mb-8">
              <h1 className="text-3xl sm:text-4xl text-[#0f172a] font-bold tracking-tight">
                Tools &amp; Technologies
              </h1>
              <p className="text-[#64748b] text-xs sm:text-sm leading-relaxed mt-2.5 max-w-xl mx-auto">
                The modern languages, frameworks, cloud databases, and AI systems powering every digital product, workflow automation, and custom service I engineer.
              </p>
            </div>

            {/* Staggered Multi-Row Cloud of Squircle Tech Tiles */}
            <div
              className="relative w-full max-w-5xl mx-auto flex flex-col items-center justify-center gap-2.5 sm:gap-3 z-10 py-2"
              id="tiles-container"
            >
              {/* ROW 1 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "typescript",
                    name: "TypeScript",
                    cat: "languages",
                    desc: "Static type checking, scalable architecture, and compile-time contract safety.",
                    companions: "React, Next.js, Node.js",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#3178c6]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg shadow-sm" viewBox="0 0 128 128">
                        <rect fill="#3178C6" height="128" rx="16" width="128" />
                        <path
                          d="M81.7 54.3V44.4H46.3v9.9h12.7v50.2h10.9V54.3h11.8zm23.8 28.3c-2.3-1.4-5.3-2.6-8.9-3.5-3.6-.9-5.9-1.9-6.9-2.9-1-.9-1.5-2.1-1.5-3.6 0-1.7.7-3 2-4 1.4-1 3.3-1.4 5.9-1.4 2.1 0 4.1.3 6 .9 1.9.6 3.6 1.5 5.1 2.7l4.5-8.2c-2-1.4-4.5-2.5-7.3-3.3-2.9-.8-6-.12-9.4-.12-4.1 0-7.7.8-10.7 2.4-3 1.6-5.4 3.8-7.1 6.6-1.7 2.8-2.6 6-2.6 9.6 0 3.7.9 6.8 2.7 9.4 1.8 2.5 4.3 4.6 7.6 6.1 3.2 1.5 7.1 2.8 11.6 3.9 3.5.9 5.8 1.9 6.9 3 1.1 1.1 1.7 2.5 1.7 4.2 0 1.9-.8 3.5-2.4 4.7-1.6 1.2-3.9 1.8-7 1.8-3.1 0-5.9-.6-8.5-1.7-2.6-1.2-4.8-2.9-6.7-5.1l-5.6 7.8c2.8 2.7 6.2 4.8 10.3 6.2 4.1 1.4 8.6 2.1 13.5 2.1 4.5 0 8.5-.8 12.1-2.4 3.6-1.6 6.4-3.9 8.4-6.8 2-2.9 3-6.4 3-10.4 0-4.1-1-7.5-3-10.1-1.8-2.5-4.7-4.7-8.6-6.4z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "javascript",
                    name: "JavaScript",
                    cat: "languages",
                    desc: "Universal ESNext dynamic runtime powering full-stack interactive digital products.",
                    companions: "Vite, React, Node.js",
                    bgClass: "bg-[#fef9c3]",
                    dotColor: "bg-[#eab308]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg shadow-sm" viewBox="0 0 128 128">
                        <rect fill="#F7DF1E" height="128" rx="16" width="128" />
                        <path
                          d="M75.5 100.8c3.8 2.3 8.3 3.7 13.2 3.7 7.7 0 12.2-3.8 12.2-9.4 0-6.1-4.4-8.3-12.2-11.6-10-4.3-16.7-8.8-16.7-18.9 0-10.6 8.3-18.4 21.1-18.4 6.7 0 12.2 1.7 16.1 4.4l-4.4 10.6c-3.3-2.2-7.2-3.9-11.7-3.9-6.1 0-9.4 3.3-9.4 7.2 0 5 3.9 7.2 11.7 10.6 11.1 4.4 17.2 9.4 17.2 20 0 12.2-9.4 19.4-23.9 19.4-7.2 0-13.9-1.7-18.9-5l5.5-8.7zM36.6 48h12.8v40.6c0 7.8-3.9 12.2-11.7 12.2-3.3 0-6.7-.6-8.9-1.7l2.2-10c1.7.6 3.3 1.1 5 1.1 3.3 0 5-1.7 5-5V48z"
                          fill="#000000"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "python",
                    name: "Python",
                    cat: "languages",
                    desc: "Data science pipelines, autonomous AI agents, and high-performance microservices.",
                    companions: "LangChain, PyTorch, FastAPI",
                    bgClass: "bg-[#fef3c7]",
                    dotColor: "bg-[#387eb8]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 110 110">
                        <defs>
                          <linearGradient id="py_grad1" x1="0" x2="1" y1="0" y2="1">
                            <stop offset="0%" stopColor="#387EB8" />
                            <stop offset="100%" stopColor="#366994" />
                          </linearGradient>
                          <linearGradient id="py_grad2" x1="0" x2="1" y1="0" y2="1">
                            <stop offset="0%" stopColor="#FFE873" />
                            <stop offset="100%" stopColor="#FFD43B" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M54.5 5.5c-24.1 0-22.6 10.5-22.6 10.5l.1 10.9h23.1v3.3H22.6S9.4 28.7 9.4 53.1c0 24.5 13.2 23.6 13.2 23.6h7.9v-11s-.4-13.2 12.9-13.2h22.3s12.5.2 12.5-12.2V22.4S80.3 5.5 54.5 5.5zm-12.3 6.9a4.1 4.1 0 1 1 0 8.2 4.1 4.1 0 0 1 0-8.2z"
                          fill="url(#py_grad1)"
                        />
                        <path
                          d="M55.5 104.5c24.1 0 22.6-10.5 22.6-10.5l-.1-10.9H54.9v-3.3h32.5s13.2 1.5 13.2-22.9c0-24.5-13.2-23.6-13.2-23.6h-7.9v11s.4 13.2-12.9 13.2H44.3s-12.5-.2-12.5 12.2v17.9s-2.1 16.9 23.7 16.9zm12.3-6.9a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2z"
                          fill="url(#py_grad2)"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "php",
                    name: "PHP",
                    cat: "languages",
                    desc: "Modern typed PHP 8.3 with JIT compilation, fibers, and expressive web ecosystems.",
                    companions: "Laravel, MySQL, Composer",
                    bgClass: "bg-[#ede9fe]",
                    dotColor: "bg-[#777bb4]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
                        <ellipse cx="64" cy="64" fill="#777BB4" rx="60" ry="36" />
                        <path
                          d="M48.2 53.6c-1.8-1.5-4.4-2.3-7.8-2.3H26.3l-8.4 29.8h9.8l2.9-10.3h4.6c4.5 0 8-.9 10.4-2.8 2.4-1.8 3.9-4.7 4.5-8.5.5-2.6.2-4.6-1.9-5.9zm-9.3 6.9c-.3 1.7-1 2.8-2.2 3.5-1.1.7-2.8 1-5 1h-3.4l2.4-8.5h4.1c1.9 0 3.1.4 3.7 1.1.5.7.6 1.7.4 2.9zm37.2-6.9c-1.8-1.5-4.4-2.3-7.8-2.3H54.2l-8.4 29.8h9.8l2.9-10.3h4.6c4.5 0 8-.9 10.4-2.8 2.4-1.8 3.9-4.7 4.5-8.5.5-2.6.2-4.6-1.9-5.9zm-9.3 6.9c-.3 1.7-1 2.8-2.2 3.5-1.1.7-2.8 1-5 1h-3.4l2.4-8.5h4.1c1.9 0 3.1.4 3.7 1.1.5.7.6 1.7.4 2.9zm39.1-9.2h-9.8l-8.4 29.8h9.8l3-10.7h11.2l-3 10.7h9.8l8.4-29.8h-9.8l-3 10.5H97.7l3.3-10.5h-5.1z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "firebase",
                    name: "Firebase",
                    cat: "databases",
                    desc: "Realtime document database, serverless backend, and instant client synchronization.",
                    companions: "React, Node.js, Google Cloud",
                    bgClass: "bg-[#ffedd5]",
                    dotColor: "bg-[#ea580c]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24">
                        <path d="M4.5 17.5L8.5 3l4 7-3.5 6.5-4.5 1z" fill="#FFA000" />
                        <path d="M19.5 17.5L16 6.5l-3.5 3.5 7 7.5z" fill="#F57C00" />
                        <path d="M12.5 10l-4-7-4 14.5L12 21l7.5-3.5-7-7.5z" fill="#FFCA28" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
              </div>

              {/* ROW 2 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                {renderTile(
                  {
                    id: "html5",
                    name: "HTML5",
                    cat: "languages",
                    desc: "Semantic DOM architecture, progressive enhancement, and WCAG accessibility standards.",
                    companions: "CSS3, JavaScript, React",
                    bgClass: "bg-[#ffedd5]",
                    dotColor: "bg-[#e44d26]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 512 512">
                        <path d="M108.4 463.3L64 0h384l-44.4 463.3L256 512l-147.6-48.7z" fill="#E44D26" />
                        <path d="M256 472.4l120.7-39.7 36.6-384H256v423.7z" fill="#F16529" />
                        <path
                          d="M256 208.5H162.2l-8.2-92.4H256V44.4H74.3l24.4 273.4H256v-109.3zm0 178.6l-.6.2-70.2-18.9-4.5-50.4H108l8.9 99.8 138.5 38.4.6-.2v-68.9z"
                          fill="#EBEBEB"
                        />
                        <path
                          d="M256 208.5h93.8l-8.9 99.7-84.9 22.9v69.2l138.5-38.4 1.3-14.7 15.6-174.9 3.6-40.3H256v76.5zm0-164.1v71.7h174.5l3.6-40.3 3.1-31.4H256z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "css3",
                    name: "CSS3",
                    cat: "languages",
                    desc: "Modern CSS Grid, cascade layers, container queries, and GPU-accelerated styling.",
                    companions: "Tailwind CSS, PostCSS",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#1572b6]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 512 512">
                        <path d="M108.4 463.3L64 0h384l-44.4 463.3L256 512l-147.6-48.7z" fill="#1572B6" />
                        <path d="M256 472.4l120.7-39.7 36.6-384H256v423.7z" fill="#33A9DC" />
                        <path
                          d="M256 208.5H162.2l-8.2-92.4H256V44.4H74.3l24.4 273.4H256v-109.3zm0 178.6l-.6.2-70.2-18.9-4.5-50.4H108l8.9 99.8 138.5 38.4.6-.2v-68.9z"
                          fill="#EBEBEB"
                        />
                        <path
                          d="M256 208.5h93.8l-8.9 99.7-84.9 22.9v69.2l138.5-38.4 1.3-14.7 15.6-174.9 3.6-40.3H256v76.5zm0-164.1v71.7h174.5l3.6-40.3 3.1-31.4H256z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "sql",
                    name: "SQL",
                    cat: "languages",
                    desc: "Declarative relational queries, optimized indexing, window analytical functions.",
                    companions: "PostgreSQL, MySQL, Supabase",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#003b57]",
                    tooltipLabel: "SQL Database",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none">
                        <path d="M20.25 4.5l-8.5-3-8.5 3v15l8.5 3 8.5-3v-15z" fill="#003B57" />
                        <path d="M11.75 3.2v17.6l6.5-2.3V5.5l-6.5-2.3z" fill="#007ACC" />
                        <text x="11.8" y="14" fill="#FFFFFF" fontSize="6.5" fontWeight="900" textAnchor="middle">SQL</text>
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "docker",
                    name: "Docker",
                    cat: "devops",
                    desc: "Multi-stage hardened container builds, rootless execution, reproducible environments.",
                    companions: "Kubernetes, Linux, CI/CD",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0284c7]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.186.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.954 0h2.119a.186.186 0 00.186-.186V6.29a.186.186 0 00-.186-.185H5.145a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m5.884 2.714h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H8.1a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.145a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185M23.76 9.89c-.365-.255-1.127-.375-1.896-.282-.14-.49-.408-.948-.775-1.32-.464-.473-1.077-.733-1.728-.733-.064 0-.129.003-.193.008a4.9 4.9 0 00-1.078-1.574A5.12 5.12 0 0014.28 4.78v-.004c-.03-.004-.06-.008-.09-.011a.187.187 0 00-.112.036l-.008.006a.186.186 0 00-.07.142v6.126H.78a.776.776 0 00-.776.777c0 4.148 2.378 7.373 6.059 8.214a13.344 13.344 0 005.155.086c4.654-.863 8.35-4.484 9.176-8.995.698-.052 2.215-.227 2.894-1.92.123-.306.126-.644.008-.952a1.05 1.05 0 00-.536-.395" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "git",
                    name: "Git",
                    cat: "devops",
                    desc: "Distributed version control, atomic commits, trunk-based deployment branching.",
                    companions: "GitHub, Bitbucket, Linux",
                    bgClass: "bg-[#ffedd5]",
                    dotColor: "bg-[#f05032]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
                        <path
                          d="M124.7 57.3L70.7 3.3c-4.4-4.4-11.5-4.4-15.9 0L37.1 21.1l20.4 20.4c4.7-1.6 10.1-.5 13.8 3.2 3.7 3.7 4.8 9.1 3.2 13.8l19.7 19.7c4.7-1.6 10.1-.5 13.8 3.2 5.3 5.3 5.3 13.9 0 19.2-5.3 5.3-13.9 5.3-19.2 0-4.1-4.1-5-10.2-2.7-15.2L70.4 67.7v38.9c1.6 1.1 3 2.7 3.9 4.6 3.1 6.8-.1 14.8-6.9 17.8-6.8 3.1-14.8-.1-17.8-6.9-3.1-6.8.1-14.8 6.9-17.8 2.6-1.2 5.5-1.5 8.2-1V63.9c-2.7.5-5.6.2-8.2-1-3.7-1.7-6.5-4.9-7.8-8.9L28.8 73.9c4.4 4.4 4.4 11.5 0 15.9L3.3 64.3c-4.4-4.4-4.4-11.5 0-15.9L57.3 3.3c4.4-4.4 11.5-4.4 15.9 0l51.5 51.5c4.4 4.4 4.4 11.5 0 15.9l-26.6 26.6-14-14 40.6-26z"
                          fill="#F05032"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "github",
                    name: "GitHub",
                    cat: "devops",
                    desc: "Continuous integration, security vulnerability auditing, package registry.",
                    companions: "Git, Docker, Vercel",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f172a]" fill="currentColor" viewBox="0 0 24 24">
                        <path
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          fillRule="evenodd"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "redis",
                    name: "Redis",
                    cat: "databases",
                    desc: "In-memory high-throughput data store, pub/sub messaging, and distributed caching.",
                    companions: "Node.js, Python, PostgreSQL",
                    bgClass: "bg-[#ffe4e6]",
                    dotColor: "bg-[#e11d48]",
                    tooltipLabel: "Redis Cache",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#e11d48]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 7l10 5 10-5-10-5zm0 8.5L4.5 7 12 3.5 19.5 7 12 10.5zM2 17l10 5 10-5v-3.5l-10 5-10-5V17zm0-5l10 5 10-5V8.5l-10 5-10-5V12z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
              </div>

              {/* ROW 3 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                {renderTile(
                  {
                    id: "gemini",
                    name: "Google Gemini",
                    cat: "ai",
                    desc: "Multimodal reasoning, 1M+ token context windows, schema function calls.",
                    companions: "Python, LangChain, Google AI Studio",
                    bgClass: "bg-[#f3e8ff]",
                    dotColor: "bg-[#9333ea]",
                    tooltipLabel: "Google Gemini",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24">
                        <defs>
                          <linearGradient id="gemini_sparkle" x1="0" x2="1" y1="0" y2="1">
                            <stop offset="0%" stopColor="#9333EA" />
                            <stop offset="50%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#EC4899" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M12 0c-.3 6.3-5.7 11.7-12 12 6.3.3 11.7 5.7 12 12 .3-6.3 5.7-11.7 12-12-6.3-.3-11.7-5.7-12-12z"
                          fill="url(#gemini_sparkle)"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "claude",
                    name: "Anthropic Claude",
                    cat: "ai",
                    desc: "High-precision coding, nuanced synthesis, deep algorithmic agent architectures.",
                    companions: "Python, Claude Code, Next.js",
                    bgClass: "bg-[#ffedd5]",
                    dotColor: "bg-[#d97706]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="#D97706" viewBox="0 0 24 24">
                        <path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v6.09l4.3-4.3a1.5 1.5 0 1 1 2.12 2.12l-4.3 4.3h6.09a1.5 1.5 0 1 1 0 3h-6.09l4.3 4.3a1.5 1.5 0 1 1-2.12 2.12l-4.3-4.3v6.09a1.5 1.5 0 1 1-3 0v-6.09l-4.3 4.3a1.5 1.5 0 1 1-2.12-2.12l4.3-4.3H3.5a1.5 1.5 0 1 1 0-3h6.09l-4.3-4.3a1.5 1.5 0 1 1 2.12-2.12l4.3 4.3V3.5A1.5 1.5 0 0 1 12 2z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "groq",
                    name: "Groq LPU",
                    cat: "ai",
                    desc: "Ultra-low-latency deterministic LPUs accelerating high-concurrency LLM inference.",
                    companions: "Python, Meta Llama, LangChain",
                    bgClass: "bg-[#fff1f2]",
                    dotColor: "bg-[#f54f35]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 rounded-sm overflow-hidden" viewBox="0 0 201 201">
                        <path fill="#F54F35" d="M0 0h201v201H0V0Z" />
                        <path
                          fill="#FEFBFB"
                          d="m128 49 1.895 1.52C136.336 56.288 140.602 64.49 142 73c.097 1.823.148 3.648.161 5.474l.03 3.247.012 3.482.017 3.613c.01 2.522.016 5.044.02 7.565.01 3.84.041 7.68.072 11.521.007 2.455.012 4.91.016 7.364l.038 3.457c-.033 11.717-3.373 21.83-11.475 30.547-4.552 4.23-9.148 7.372-14.891 9.73l-2.387 1.055c-9.275 3.355-20.3 2.397-29.379-1.13-5.016-2.38-9.156-5.17-13.234-8.925 3.678-4.526 7.41-8.394 12-12l3.063 2.375c5.572 3.958 11.135 5.211 17.937 4.625 6.96-1.384 12.455-4.502 17-10 4.174-6.784 4.59-12.222 4.531-20.094l.012-3.473c.003-2.414-.005-4.827-.022-7.241-.02-3.68 0-7.36.026-11.04-.003-2.353-.008-4.705-.016-7.058l.025-3.312c-.098-7.996-1.732-13.21-6.681-19.47-6.786-5.458-13.105-8.211-21.914-7.792-7.327 1.188-13.278 4.7-17.777 10.601C75.472 72.012 73.86 78.07 75 85c2.191 7.547 5.019 13.948 12 18 5.848 3.061 10.892 3.523 17.438 3.688l2.794.103c2.256.082 4.512.147 6.768.209v16c-16.682.673-29.615.654-42.852-10.848-8.28-8.296-13.338-19.55-13.71-31.277.394-9.87 3.93-17.894 9.562-25.875l1.688-2.563C84.698 35.563 110.05 34.436 128 49Z"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "vercel",
                    name: "Vercel",
                    cat: "devops",
                    desc: "Serverless edge functions, instant rollback environments, zero-config CI/CD.",
                    companions: "Next.js, React, Tailwind CSS",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f172a]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 19.5h20L12 2z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "linux",
                    name: "Linux",
                    cat: "devops",
                    desc: "Kernel optimization, systemd process supervision, high-security server hosting.",
                    companions: "Bash, Docker, Git",
                    bgClass: "bg-[#fef9c3]",
                    dotColor: "bg-[#eab308]",
                    tooltipLabel: "Linux Server",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
                        <path
                          d="M64 4c-16 0-25 15-25 32 0 6 2 12 5 17-5 6-9 14-9 24 0 14 8 26 21 30-3 3-5 7-5 11 0 4 6 6 13 6s13-2 13-6c0-4-2-8-5-11 13-4 21-16 21-30 0-10-4-18-9-24 3-5 5-11 5-17 0-17-9-32-25-32z"
                          fill="#000000"
                        />
                        <path
                          d="M64 46c-13 0-20 12-20 28 0 17 9 26 20 26s20-9 20-26c0-16-7-28-20-28z"
                          fill="#FFFFFF"
                        />
                        <ellipse cx="56" cy="32" fill="#FFFFFF" rx="3" ry="4" />
                        <ellipse cx="72" cy="32" fill="#FFFFFF" rx="3" ry="4" />
                        <circle cx="56" cy="33" fill="#000000" r="1.5" />
                        <circle cx="72" cy="33" fill="#000000" r="1.5" />
                        <path d="M59 39c-2 0-7 2-7 4 0 3 6 5 12 5s12-2 12-5c0-2-5-4-7-4h-10z" fill="#FFA000" />
                        <path
                          d="M39 108c-8 0-15 4-15 8 0 5 12 8 24 8 8 0 11-3 11-6 0-6-10-10-20-10zm50 0c-10 0-20 4-20 10 0 3 3 6 11 6 12 0 24-3 24-8 0-4-7-8-15-8z"
                          fill="#FFC107"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "bitbucket",
                    name: "Bitbucket",
                    cat: "devops",
                    desc: "Enterprise source repositories, Jira sync, Bitbucket CI/CD pipelines.",
                    companions: "Git, Jira, Docker",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0284c7]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M2.5 3.5h19l-2.6 15.3c-.2 1-1 1.7-2 1.7H7.1c-1 0-1.8-.7-2-1.7L2.5 3.5zm11.2 10.3h-3.4L9 8.2h6l-1.3 5.6z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "bash",
                    name: "Bash",
                    cat: "languages",
                    desc: "Shell automation, cron jobs, environment setup scripts, infrastructure orchestration.",
                    companions: "Linux, Docker, Git",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#334155]",
                    tooltipLabel: "Bash CLI",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#334155]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm3 4l4 4-4 4 1.4 1.4 5.4-5.4-5.4-5.4L7 8zm7 9h6v-2h-6v2z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
              </div>

              {/* ROW 4 (Figma + Next.js + React + Ghost + Architecture Core + Ghost + Node.js + PostgreSQL + Supabase + Tailwind CSS) */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap relative">
                {renderTile(
                  {
                    id: "figma",
                    name: "Figma",
                    cat: "design",
                    desc: "Production design systems, component token architectures, and interactive prototypes.",
                    companions: "Tailwind CSS, React, Tokens",
                    bgClass: "bg-[#fae8ff]",
                    dotColor: "bg-[#a259ff]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 38 57">
                        <path
                          d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
                          fill="#1ABCFE"
                        />
                        <path
                          d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
                          fill="#0ACF83"
                        />
                        <path
                          d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
                          fill="#FF7262"
                        />
                        <path
                          d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
                          fill="#F24E1E"
                        />
                        <path
                          d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
                          fill="#A259FF"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "nextjs",
                    name: "Next.js",
                    cat: "frontend",
                    desc: "React Server Components, edge SSR rendering, route handlers, streaming suspense.",
                    companions: "React, TypeScript, Vercel",
                    bgClass: "bg-[#fce7f3]",
                    dotColor: "bg-[#0f172a]",
                    tooltipLabel: "Next.js 15",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 180 180">
                        <circle cx="90" cy="90" fill="#0F172A" r="90" />
                        <path
                          d="M149.5 157.5L69.1 54H54v72h12.1V69.4l73.9 95.4c3.3-2.2 6.5-4.6 9.5-7.3z"
                          fill="#FFFFFF"
                        />
                        <path d="M115 54h12.1v72H115V54z" fill="#FFFFFF" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "react",
                    name: "React",
                    cat: "frontend",
                    desc: "Declarative component architecture, Concurrent Mode hooks, virtual DOM efficiency.",
                    companions: "Next.js, TypeScript, Tailwind CSS",
                    bgClass: "bg-[#dcfce7]",
                    dotColor: "bg-[#00d8ff]",
                    tooltipLabel: "React 19",
                    icon: (
                      <svg className="w-8 h-8 text-[#00D8FF]" fill="none" viewBox="-11.5 -10.23 23 20.46">
                        <circle cx="0" cy="0" fill="#00D8FF" r="2" />
                        <g stroke="#00D8FF" strokeWidth="1">
                          <ellipse rx="11" ry="4.2" />
                          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                        </g>
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />

                {/* CENTRAL BRAND CORE */}
                <div className="tile-wrapper relative cursor-pointer" onClick={resetAll}>
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-[#fed7aa]/50 via-[#fbcfe8]/40 to-[#e9d5ff]/50 blur-xl opacity-80 hover:opacity-100 transition-opacity pointer-events-none" />
                  <div className="squircle-tile bg-white border border-[#f1f3f7] shadow-[0_8px_24px_rgba(225,29,72,0.12)] relative z-10 hover:scale-105 transition-transform duration-300">
                    <div className="relative flex items-center justify-center">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-tr from-[#9f1239] via-[#e11d48] to-[#fb7185] flex items-center justify-center text-white shadow-sm">
                        <svg
                          className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                          <line x1="12" x2="12" y1="22.08" y2="12" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="tile-tooltip">
                    <span className="w-2 h-2 rounded-full bg-[#e11d48]"></span>
                    <span>Architecture Core</span>
                  </div>
                </div>

                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "nodejs",
                    name: "Node.js",
                    cat: "backend",
                    desc: "V8 event-driven asynchronous microservices, thread pools, and worker clusters.",
                    companions: "Express.js, TypeScript, PostgreSQL",
                    bgClass: "bg-[#dcfce7]",
                    dotColor: "bg-[#339933]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 256 289">
                        <path d="M128 0L249.5 70.1v140.2L128 280.5 6.5 210.3V70.1L128 0z" fill="#339933" />
                        <path d="M128 21.7l102.3 59.1v118.2L128 258.1 25.7 199V80.8L128 21.7z" fill="#66CC33" />
                        <path
                          d="M140.7 75.3c0-3.8-3.1-6.9-6.9-6.9h-11.6c-3.8 0-6.9 3.1-6.9 6.9v35.8c0 3.8 3.1 6.9 6.9 6.9h11.6c3.8 0 6.9-3.1 6.9-6.9V75.3zm-6.9 119.8c-18.4 0-33.3-14.9-33.3-33.3V131h20.5v30.8c0 7.1 5.7 12.8 12.8 12.8 7.1 0 12.8-5.7 12.8-12.8V131h20.5v30.8c0 18.4-14.9 33.3-33.3 33.3z"
                          fill="#FFFFFF"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "postgresql",
                    name: "PostgreSQL",
                    cat: "databases",
                    desc: "ACID relational schemas, pgvector high-dimensional embeddings, and JSONB documents.",
                    companions: "Supabase, Prisma, Node.js",
                    bgClass: "bg-[#e0e7ff]",
                    dotColor: "bg-[#336791]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
                        <path
                          d="M64 8c-28.5 0-51.5 19.3-51.5 43.1 0 14.5 8.6 27.4 22 35.5-.8 3.3-2.6 10.4-8 15.3-1.3 1.2-.4 3.4 1.3 3.4 8.7 0 18.7-4.4 24.3-8.8 3.8.9 7.8 1.4 11.9 1.4 28.5 0 51.5-19.3 51.5-43.1S92.5 8 64 8z"
                          fill="#336791"
                        />
                        <path
                          d="M63.7 20.3c-21.8 0-39.5 14.8-39.5 33 0 11.1 6.6 21 16.9 27.2-.6 2.5-2 8-6.1 11.7-1 .9-.3 2.6 1 2.6 6.7 0 14.3-3.4 18.6-6.7 2.9.7 6 1.1 9.1 1.1 21.8 0 39.5-14.8 39.5-33s-17.7-32.9-39.5-32.9zm17.6 30.6c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6 6 2.7 6 6zm-35.2 0c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6 6 2.7 6 6z"
                          fill="#FFFFFF"
                          opacity="0.9"
                        />
                        <circle cx="54.1" cy="50.9" fill="#336791" r="2.5" />
                        <circle cx="75.3" cy="50.9" fill="#336791" r="2.5" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "supabase",
                    name: "Supabase",
                    cat: "databases",
                    desc: "Serverless Postgres backend, Row-Level Security, real-time channels & instant vector search.",
                    companions: "PostgreSQL, Next.js, pgvector",
                    bgClass: "bg-[#dcfce7]",
                    dotColor: "bg-[#3ecf8e]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 109 113">
                        <path
                          d="M63.7 110.3c-2.3 3.1-7.4 1.5-7.4-2.4V68.2H10.1c-4.4 0-6.9-5-4.3-8.6L55.4 2.7c2.3-3.1 7.4-1.5 7.4 2.4v39.7h46.2c4.4 0 6.9 5 4.3 8.6L63.7 110.3z"
                          fill="#3ECF8E"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "tailwind",
                    name: "Tailwind CSS",
                    cat: "frontend",
                    desc: "Utility-first design tokens, arbitrary values, and lightning zero-runtime CSS bundle.",
                    companions: "React, Next.js, Shadcn UI",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#06b6d4]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#06B6D4]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.7 10.6 15 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C7.7 17.8 9 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
              </div>

              {/* ROW 5 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                {renderTile(
                  {
                    id: "reactnative",
                    name: "React Native",
                    cat: "frontend",
                    desc: "Cross-platform native mobile iOS and Android apps powered by shared declarative logic.",
                    companions: "Expo, TypeScript, React",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0284c7]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "expo",
                    name: "Expo",
                    cat: "frontend",
                    desc: "Universal native development platform and streamlined EAS mobile build pipelines.",
                    companions: "React Native, TypeScript",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f172a]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M2.5 17.5L12 3l9.5 14.5H16L12 8.5l-4 9H2.5z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "vite",
                    name: "Vite",
                    cat: "frontend",
                    desc: "Instant ES module HMR bundler, Rollup tree-shaking, and near-instant local dev server.",
                    companions: "React, TypeScript, Tailwind",
                    bgClass: "bg-[#ede9fe]",
                    dotColor: "bg-[#bd34fe]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 128 128">
                        <path
                          d="M120.7 18.6L67.1 118.8c-1.3 2.4-4.8 2.4-6.1 0L7.3 18.6c-1.5-2.8.9-6.1 4-5.6l52.7 8.8 52.7-8.8c3.1-.5 5.5 2.8 4 5.6z"
                          fill="url(#vite_grad1)"
                        />
                        <path
                          d="M74.8 14.9L36.2 59.4h22.6l-10.2 45.3 43.2-57.1H70.7l4.1-32.6z"
                          fill="url(#vite_grad2)"
                        />
                        <defs>
                          <linearGradient gradientUnits="userSpaceOnUse" id="vite_grad1" x1="7.3" x2="120.7" y1="13" y2="120">
                            <stop stopColor="#41D1FF" />
                            <stop offset="1" stopColor="#BD34FE" />
                          </linearGradient>
                          <linearGradient gradientUnits="userSpaceOnUse" id="vite_grad2" x1="36" x2="92" y1="14" y2="104">
                            <stop stopColor="#FFEA83" />
                            <stop offset="1" stopColor="#FFDD35" />
                          </linearGradient>
                        </defs>
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "express",
                    name: "Express.js",
                    cat: "backend",
                    desc: "Minimalist, flexible routing middleware for high-concurrency microservices and APIs.",
                    companions: "Node.js, PostgreSQL, TypeScript",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f172a]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 18.579h-4.432l-3.364-4.887-3.371 4.887H1.185L8.76 7.421H4.409l1.603-2.39h8.406l-7.575 11.157h3.364l3.371-4.887 3.364 4.887H24l-7.575-11.157h4.351l-1.603-2.39H10.767l7.575 11.157L24 18.579z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "laravel",
                    name: "Laravel",
                    cat: "backend",
                    desc: "Eloquent ORM, robust queues, events, and expressive full-stack PHP architecture.",
                    companions: "PHP, MySQL, Redis",
                    bgClass: "bg-[#ffe4e6]",
                    dotColor: "bg-[#ff2d20]",
                    tooltipLabel: "Laravel 11",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF2D20]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm0 3.3l7 3.8-3 1.7-7-3.8 3-1.7zm-8 4.7l7 3.8v7.2L4 17.3v-7.3zm9 11v-7.2l7-3.8v7.3L13 21z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "mysql",
                    name: "MySQL",
                    cat: "databases",
                    desc: "Battle-tested InnoDB transactional relational storage engine with robust clustering.",
                    companions: "PHP, Laravel, Node.js",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#00758f]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
                        <path
                          d="M64 12c-28.7 0-52 23.3-52 52s23.3 52 52 52 52-23.3 52-52-23.3-52-52-52zm-5.7 80.3c-2.3 0-4.6-.3-6.8-1-1.7-.5-3.3-1.3-4.8-2.2l-2.4 4.7c2.3 1.4 4.8 2.4 7.4 3.1 2.8.7 5.7 1 8.6 1 4.5 0 8.5-.9 12-2.7 3.4-1.8 6.1-4.4 8-7.7 1.9-3.3 2.8-7.2 2.8-11.6 0-3.3-.6-6.3-1.9-9-1.3-2.7-3.1-4.9-5.4-6.8-2.3-1.8-5-3.2-8.2-4.2l-4.5-1.4c-2.8-.9-4.8-1.9-6-3-1.2-1.1-1.8-2.5-1.8-4.3 0-1.8.7-3.3 2.1-4.4 1.4-1.1 3.4-1.7 5.9-1.7 2 0 4 .3 6 .8 2 .6 3.8 1.4 5.3 2.5l2.4-4.8c-2-1.3-4.2-2.3-6.6-3-2.4-.7-4.9-1-7.4-1-4.3 0-8.1.9-11.3 2.6-3.2 1.7-5.7 4.2-7.5 7.4-1.8 3.1-2.7 6.8-2.7 11 0 3.2.6 6.1 1.9 8.7 1.3 2.6 3.1 4.8 5.4 6.6 2.3 1.8 5.1 3.2 8.4 4.2l4.7 1.5c2.9.9 5 1.9 6.2 3.1 1.2 1.2 1.8 2.7 1.8 4.6 0 2-.8 3.6-2.3 4.9-1.4 1.3-3.6 1.9-6.3 1.9z"
                          fill="#00758F"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "prisma",
                    name: "Prisma",
                    cat: "databases",
                    desc: "Next-generation TypeScript ORM with declarative schema modeling and auto migrations.",
                    companions: "TypeScript, PostgreSQL, Next.js",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#2d3748]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#2d3748]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22.062 18.256L13.847.697A1.851 1.851 0 0 0 12.18 0a1.85 1.85 0 0 0-1.667.697L.207 18.256a1.849 1.849 0 0 0 .227 2.378l2.946 2.946a1.85 1.85 0 0 0 2.617 0l14.802-14.8a1.85 1.85 0 0 0 0-2.618l-1.396-1.395 2.659 13.489zM12.18 3.513l5.597 11.96-7.857-7.857 2.26-4.103z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "pgvector",
                    name: "pgvector",
                    cat: "databases",
                    desc: "Open-source vector similarity search extension for PostgreSQL powering semantic RAG embeddings.",
                    companions: "PostgreSQL, LangChain, OpenAI",
                    bgClass: "bg-[#ecfdf5]",
                    dotColor: "bg-[#336791]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#336791" />
                        <path d="M7 14l3-6 4 4 3-6" stroke="#3ECF8E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="17" cy="6" r="1.8" fill="#FFFFFF" />
                        <circle cx="14" cy="12" r="1.8" fill="#FFFFFF" />
                        <circle cx="10" cy="8" r="1.8" fill="#FFFFFF" />
                        <circle cx="7" cy="14" r="1.8" fill="#FFFFFF" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
              </div>

              {/* ROW 6 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                {renderTile(
                  {
                    id: "n8n",
                    name: "n8n",
                    cat: "automation",
                    desc: "Fair-code workflow automation orchestrating custom AI agents, webhooks, and SaaS tools.",
                    companions: "Webhooks, OpenAI, PostgreSQL",
                    bgClass: "bg-[#ffedd5]",
                    dotColor: "bg-[#ea580c]",
                    tooltipLabel: "n8n Automation",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 128 128">
                        <path d="M26 44a18 18 0 1 0 0 36 18 18 0 0 0 0-36zm76-26a18 18 0 1 0 0 36 18 18 0 0 0 0-36zm0 54a18 18 0 1 0 0 36 18 18 0 0 0 0-36z" fill="#EA580C" />
                        <path d="M39 56l48-20m-48 30l48 20" stroke="#EA580C" strokeLinecap="round" strokeWidth="8" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "zapier",
                    name: "Zapier",
                    cat: "automation",
                    desc: "No-code enterprise event bus connecting 6,000+ app ecosystems seamlessly.",
                    companions: "Slack, Gmail, Webhooks",
                    bgClass: "bg-[#ffedd5]",
                    dotColor: "bg-[#ff4f00]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF4F00]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.5 3h-3v7.5H3v3h7.5V21h3v-7.5H21v-3h-7.5V3z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "make",
                    name: "Make",
                    cat: "automation",
                    desc: "Visual modular automation platform orchestrating multi-step API webhooks and data routers.",
                    companions: "Zapier, Slack, OpenAI",
                    bgClass: "bg-[#f3e8ff]",
                    dotColor: "bg-[#6d28d9]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#6d28d9]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.25 10.354V1.875L20.59 6.11v8.478l-7.34 4.236v-8.47zM10.75 13.646v8.479L3.41 17.89V9.412l7.34-4.236v8.47zM2.08 7.375L9.42 3.14l7.34 4.235-7.34 4.236L2.08 7.375zm19.84 9.25l-7.34 4.235-7.34-4.235 7.34-4.236 7.34 4.236z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "slack",
                    name: "Slack API",
                    cat: "automation",
                    desc: "Interactive slash commands, conversational bots, Block Kit, and incident management.",
                    companions: "n8n, Node.js, Webhooks",
                    bgClass: "bg-[#fef9c3]",
                    dotColor: "bg-[#2eb67d]",
                    tooltipLabel: "Slack",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 128 128">
                        <path d="M29.5 78.5a13 13 0 1 1-13-13h13v13zm6.5 0a13 13 0 0 1 26 0v32.5a13 13 0 1 1-26 0V78.5z" fill="#E01E5A" />
                        <path d="M49.5 29.5a13 13 0 1 1 13-13v13h-13zm0 6.5a13 13 0 0 1 0 26H17a13 13 0 1 1 0-26h32.5z" fill="#36C5F0" />
                        <path d="M98.5 49.5a13 13 0 1 1 13 13h-13v-13zm-6.5 0a13 13 0 0 1-26 0V17a13 13 0 1 1 26 0v32.5z" fill="#2EB67D" />
                        <path d="M78.5 98.5a13 13 0 1 1-13 13v-13h13zm0-6.5a13 13 0 0 1 0-26H111a13 13 0 1 1 0 26H78.5z" fill="#ECB22E" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "gmail",
                    name: "Gmail API",
                    cat: "automation",
                    desc: "Automated mail dispatch, transactional inbox parsing, OAuth authentication workflows.",
                    companions: "Google Workspace, n8n",
                    bgClass: "bg-[#ffe4e6]",
                    dotColor: "bg-[#ea4335]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24">
                        <path d="M2 6l10 7 10-7v12H2V6z" fill="#EA4335" />
                        <path d="M22 6L12 13 2 6h20z" fill="#C5221F" />
                        <path d="M2 6v12h4V9l6 4 6-4v9h4V6L12 13 2 6z" fill="#FFFFFF" opacity="0.35" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "gdrive",
                    name: "Google Drive",
                    cat: "automation",
                    desc: "Cloud asset synchronization, folder permissions, and document ingestion pipelines.",
                    companions: "Google Workspace, Python",
                    bgClass: "bg-[#dcfce7]",
                    dotColor: "bg-[#00ac47]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24">
                        <path d="M8 20.5l-6-10.5 4.5-8h7l-5.5 10.5H8z" fill="#0066DA" />
                        <path d="M13.5 2h7l-4.5 8h-7l4.5-8z" fill="#FFBA00" />
                        <path d="M22 18H8l2.5-4.5h11.5L22 18z" fill="#00AC47" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "gcalendar",
                    name: "Google Calendar",
                    cat: "automation",
                    desc: "Programmatic event scheduling, free/busy querying, and calendar synchronization.",
                    companions: "Gmail, Make, Node.js",
                    bgClass: "bg-[#eff6ff]",
                    dotColor: "bg-[#1a73e8]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none">
                        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2z" fill="#4285F4" />
                        <path d="M5 8h14v12H5z" fill="#FFFFFF" />
                        <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-2 .9-2 2v2h18V6c0-1.1-.9-2-2-2z" fill="#1A73E8" />
                        <text x="12" y="17" fill="#1A73E8" fontSize="8" fontWeight="bold" textAnchor="middle">31</text>
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "telegram",
                    name: "Telegram",
                    cat: "automation",
                    desc: "High-speed bot APIs, real-time alert broadcasts, channels, and instant webhooks.",
                    companions: "n8n, Python, Node.js",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0284c7]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.52 2.77-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .37z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
              </div>

              {/* ROW 7 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                {renderTile(
                  {
                    id: "playwright",
                    name: "Playwright",
                    cat: "testing",
                    desc: "End-to-end automated cross-browser testing with auto-wait, codegen, and tracing.",
                    companions: "TypeScript, Chromium, CI/CD",
                    bgClass: "bg-[#f0fdf4]",
                    dotColor: "bg-[#2ead33]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M19.5 7.5c-1.38 0-2.5 1.12-2.5 2.5v5.5a4.5 4.5 0 0 1-9 0V11a2.5 2.5 0 1 0-5 0v4.5A7.5 7.5 0 0 0 10.5 23a7.5 7.5 0 0 0 7.5-7.5V10c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v4h2v-4c0-1.93-1.57-3.5-3.5-3.5z"
                          fill="#2EAD33"
                        />
                        <circle cx="16" cy="11" r="1.5" fill="#C0392B" />
                        <circle cx="8" cy="11" r="1.5" fill="#2EAD33" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "selenium",
                    name: "Selenium",
                    cat: "testing",
                    desc: "WebDriver-driven browser automation for complex multi-session integration tests.",
                    companions: "Python, Playwright, Node.js",
                    bgClass: "bg-[#ecfdf5]",
                    dotColor: "bg-[#43b02a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#43b02a]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M0 1.5v21h24v-21H0zm2.25 2.25h19.5v16.5H2.25V3.75zm3.84 5.37v1.89c0 1.84 1.34 3.03 3.32 3.03 1.12 0 1.94-.37 2.45-.88l-1.01-1.39c-.39.37-.87.58-1.42.58-.93 0-1.45-.52-1.45-1.39h4.94v-.48c0-1.92-1.28-3.36-3.41-3.36-2.07 0-3.42 1.4-3.42 3.36zm1.9 1.44c.05-.78.53-1.36 1.48-1.36.87 0 1.39.54 1.44 1.36h-2.92z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "postman",
                    name: "Postman",
                    cat: "testing",
                    desc: "API lifecycle development, collection runners, automated mock servers, and contract testing.",
                    companions: "Express.js, TypeScript, REST",
                    bgClass: "bg-[#fff7ed]",
                    dotColor: "bg-[#ff6c37]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#ff6c37]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.568 0C6.074 0 0 6.075 0 13.568c0 7.495 6.074 13.57 13.568 13.57 7.494 0 13.57-6.075 13.57-13.57C27.138 6.075 21.062 0 13.568 0zm7.15 8.918l-3.322 3.322a3.784 3.784 0 0 0-.256-.47l3.578-2.852zm-5.184 5.185l-1.055 1.054a3.837 3.837 0 0 1-.72-.334l1.44-1.44c.12.247.234.488.335.72zm-2.032-1.22a1.884 1.884 0 1 1 2.664-2.664 1.884 1.884 0 0 1-2.664 2.664z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "shadcn",
                    name: "Shadcn UI",
                    cat: "frontend",
                    desc: "Accessible, beautifully styled headless copy-paste UI component primitives.",
                    companions: "Radix UI, Tailwind CSS, React",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-6 h-6 text-[#0f172a]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <line x1="4" x2="20" y1="20" y2="4" />
                        <line x1="4" x2="12" y1="12" y2="4" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "radix",
                    name: "Radix UI",
                    cat: "frontend",
                    desc: "Unstyled, accessible UI primitives conforming strictly to WAI-ARIA guidelines.",
                    companions: "Shadcn UI, React, Tailwind",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-6 h-6 text-[#0f172a]" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="6" cy="12" r="3" />
                        <path d="M11 6h7a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3h-7V6z" />
                        <path d="M11 12h7a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3h-7v-6z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "cursor",
                    name: "Cursor",
                    cat: "design",
                    desc: "AI-first code editor with deep semantic codebase indexing and agent workflows.",
                    companions: "TypeScript, Python, Claude Code",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 467 533" fill="none">
                        <path
                          d="M233.37 0L0 134.74v262.61l233.37 134.74 233.36-134.74V134.74L233.37 0zm0 54.49l184.88 106.74-184.88 106.74L48.49 161.23 233.37 54.49zM38.79 193.37l174.92 101v202L38.79 395.37V193.37zm214.24 303V294.37l174.92-101v202l-174.92 101z"
                          fill="#0f172a"
                        />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "photoshop",
                    name: "Adobe Photoshop",
                    cat: "design",
                    desc: "High-fidelity raster asset manipulation, color grading, and texture pipelines.",
                    companions: "Figma, UI Design",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0284c7]",
                    tooltipLabel: "Photoshop",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 rounded-md shadow-sm" viewBox="0 0 24 24">
                        <rect fill="#001e36" height="24" rx="4" width="24" />
                        <text fill="#31a8ff" fontFamily="sans-serif" fontSize="11" fontWeight="bold" x="5" y="16.5">
                          Ps
                        </text>
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
              </div>

              {/* ROW 8 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                {renderTile(
                  {
                    id: "langchain",
                    name: "LangChain",
                    cat: "ai",
                    desc: "Production LLM orchestrations, retrieval-augmented chains, and autonomous agent loops.",
                    companions: "Python, OpenAI, pgvector",
                    bgClass: "bg-[#f0fdf4]",
                    dotColor: "bg-[#16a34a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M7.531 15.976a7.534 7.534 0 0 0 0-10.651L2.206 0A7.54 7.54 0 0 0 0 5.326c0 1.996.794 3.913 2.206 5.325zm11.143.493a7.535 7.535 0 0 0-10.65 0l5.325 5.325a7.54 7.54 0 0 0 5.325-5.325zm3.12-11.144a7.534 7.534 0 0 0 0 10.651l5.325 5.325a7.54 7.54 0 0 0 2.206-5.325 7.54 7.54 0 0 0-2.206-5.325zm-11.143-.493a7.535 7.535 0 0 0 10.65 0L15.976 0a7.54 7.54 0 0 0-5.325 5.325z"
                          fill="#1C3C3C"
                        />
                        <circle cx="12" cy="12" r="3" fill="#2E7D32" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "llama",
                    name: "Meta Llama",
                    cat: "ai",
                    desc: "Open-weights foundation models (8B to 70B parameters) fine-tuned for on-prem edge inference.",
                    companions: "Python, Groq, Ollama",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0081fb]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0081fb]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8.618 16.924c-2.31 0-4.08-1.748-4.08-4.27 0-2.52 1.77-4.269 4.08-4.269 2.08 0 3.518 1.458 4.675 3.123 1.157 1.666 2.595 3.123 4.675 3.123 2.31 0 4.08-1.748 4.08-4.27 0-2.52-1.77-4.269-4.08-4.269-2.08 0-3.518 1.458-4.675 3.123-1.157 1.666-2.595 3.123-4.675 3.123zm0-10.652c3.486 0 5.568 2.222 6.944 4.204 1.376 1.983 3.458 4.204 6.944 4.204 3.738 0 6.544-2.822 6.544-6.428 0-3.606-2.806-6.428-6.544-6.428-3.486 0-5.568 2.222-6.944 4.204-1.376-1.982-3.458-4.204-6.944-4.204C5.132 1.776 2.326 4.598 2.326 8.204c0 3.606 2.806 6.428 6.292 6.428z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "resend",
                    name: "Resend",
                    cat: "automation",
                    desc: "Developer-first email delivery infrastructure built on React Email templates.",
                    companions: "React, Next.js, Node.js",
                    bgClass: "bg-[#f1f5f9]",
                    dotColor: "bg-[#0f172a]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0f172a]" fill="currentColor" viewBox="0 0 1800 1800">
                        <path d="M1000.46 450C1174.77 450 1278.43 553.669 1278.43 691.282C1278.43 828.896 1174.77 932.563 1000.46 932.563H912.382L1350 1350H1040.82L707.794 1033.48C683.944 1011.47 672.936 985.781 672.935 956.425C672.935 901.464 713.303 857.431 772.018 857.431H1000.46C1077.52 857.431 1125.23 806.055 1125.23 728.899C1125.23 651.743 1077.52 600.367 1000.46 600.367H450V450H1000.46ZM450 750H600V1350H450V750Z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "django",
                    name: "Django REST",
                    cat: "backend",
                    desc: "Batteries-included web framework with powerful ORM and enterprise REST framework.",
                    companions: "Python, PostgreSQL, Redis",
                    bgClass: "bg-[#ecfdf5]",
                    dotColor: "bg-[#092e20]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#092e20]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9.998 0h3.999v16.71c-1.391.246-2.528.368-3.41.368-3.68 0-5.59-1.574-5.59-4.605 0-3.082 2.052-5.074 5.001-5.074.654 0 1.25.072 1.79.215V0zm0 10.155c-.417-.102-.857-.153-1.32-.153-1.625 0-2.617 1.074-2.617 2.802 0 1.637.95 2.589 2.547 2.589.418 0 .88-.041 1.39-.123v-5.115zm7.41-10.155h3.99v14.478c-1.782.358-3.082.542-3.99.542V0zm0 17.518c.908 0 2.208-.184 3.99-.542V24c-1.782.358-3.082.542-3.99.542v-7.024z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "clickup",
                    name: "ClickUp",
                    cat: "automation",
                    desc: "Bi-directional project synchronization, task webhooks, and sprint automation.",
                    companions: "Slack, GitHub, n8n",
                    bgClass: "bg-[#fae8ff]",
                    dotColor: "bg-[#7b68ee]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24">
                        <path d="M4 17.5L6.5 15c3.2 3 7.8 3 11 0l2.5 2.5c-4.5 4.5-11.5 4.5-16 0z" fill="#7B68EE" />
                        <path d="M12 4.5l-6 5.5 2 2 4-3.5 4 3.5 2-2-6-5.5z" fill="#FF007F" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
              </div>

              {/* ROW 9 */}
              <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                <div className="squircle-tile ghost-tile" />
                {renderTile(
                  {
                    id: "openai",
                    name: "OpenAI",
                    cat: "ai",
                    desc: "GPT-4o reasoning models, function calling schemas, and scalable developer APIs.",
                    companions: "Python, Next.js, LangChain",
                    bgClass: "bg-[#dcfce7]",
                    dotColor: "bg-[#10b981]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#10b981]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22.28 9.37a5.99 5.99 0 0 0-.52-4.94 6.07 6.07 0 0 0-6.57-2.8 6.02 6.02 0 0 0-4.63-2.13A6.06 6.06 0 0 0 4.67 3.6 6.06 6.06 0 0 0 .9 7.6a6.02 6.02 0 0 0 1.25 6.64 6 6 0 0 0 .52 4.93 6.08 6.08 0 0 0 6.57 2.81 6.04 6.04 0 0 0 4.64 2.13c2.72 0 5.09-1.8 5.89-4.39a6.06 6.06 0 0 0 3.77-4.01 6.02 6.02 0 0 0-1.26-6.64zM12 21.6a4.54 4.54 0 0 1-2.9-1.04l.15-.09 4.8-2.77a.78.78 0 0 0 .39-.68v-6.76l2.03 1.17v5.63a4.57 4.57 0 0 1-4.47 4.54zm-8.23-4.2a4.53 4.53 0 0 1-.55-3.03l.15.09 4.8 2.77c.24.14.54.14.78 0l5.86-3.38v2.34l-4.88 2.82a4.56 4.56 0 0 1-6.16-1.61zm-1.1-9.98a4.54 4.54 0 0 1 2.35-2l-.01.17v5.54a.78.78 0 0 0 .39.68l5.86 3.38-2.03 1.18-4.88-2.82a4.56 4.56 0 0 1-1.68-6.13zm15.65 3.3l-5.86-3.38 2.03-1.17 4.88 2.82a4.56 4.56 0 0 1 1.68 6.13 4.54 4.54 0 0 1-2.34 2.01v-5.73a.78.78 0 0 0-.39-.68zm2.08 7.3a4.53 4.53 0 0 1 .55 3.03l-.15-.09-4.8-2.77a.78.78 0 0 0-.78 0l-5.86 3.38v-2.34l4.88-2.82a4.56 4.56 0 0 1 6.16 1.61zM8.33 13.9L6.3 12.72v-5.63a4.57 4.57 0 0 1 7.37-3.5l-.15.09-4.8 2.77a.78.78 0 0 0-.39.68v6.77zm1.17-2.4l2.5-1.44 2.5 1.44v2.89l-2.5 1.44-2.5-1.44v-2.89z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "graphql",
                    name: "GraphQL",
                    cat: "backend",
                    desc: "Declarative typed data query language and federated microservice API graphs.",
                    companions: "React, TypeScript, Apollo",
                    bgClass: "bg-[#fae8ff]",
                    dotColor: "bg-[#bd34fe]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#e11d48]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2a2 2 0 0 0-2 2c0 .26.05.5.14.72L5.8 7.74a2 2 0 0 0-1.8-.74 2 2 0 0 0-2 2c0 .88.58 1.63 1.38 1.89l-.36 6.22a2 2 0 0 0-.02.39 2 2 0 0 0 2 2c.88 0 1.63-.58 1.89-1.38l6.22.36c.12.78.79 1.38 1.61 1.38s1.49-.6 1.61-1.38l6.22-.36a2 2 0 0 0 1.89 1.38 2 2 0 0 0 2-2c0-.13-.01-.26-.03-.39l-.36-6.22a2 2 0 0 0 1.38-1.89 2 2 0 0 0-2-2 2 2 0 0 0-1.8.74l-4.34-3.02c.09-.22.14-.46.14-.72a2 2 0 0 0-2-2zm0 2.5a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm-7 5a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm14 0a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm-12.8 8a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm11.6 0a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                {renderTile(
                  {
                    id: "kubernetes",
                    name: "Kubernetes",
                    cat: "devops",
                    desc: "Automated container deployment, resilient auto-scaling, and pod orchestration.",
                    companions: "Docker, Helm, Linux",
                    bgClass: "bg-[#e0f2fe]",
                    dotColor: "bg-[#0284c7]",
                    icon: (
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm0 2.2l6.8 4v8L12 20.2 5.2 16.2v-8L12 4.2zm-.9 2.8v2.3h1.8V7h-1.8zm-3.6 2.5l1.3 1.3 1.3-1.3-1.3-1.3-1.3 1.3zm7.2 0l1.3 1.3 1.3-1.3-1.3-1.3-1.3 1.3zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-4.5 4.5l1.3 1.3 1.3-1.3-1.3-1.3-1.3 1.3zm9 0l1.3 1.3 1.3-1.3-1.3-1.3-1.3 1.3zM11.1 15v2h1.8v-2h-1.8z" />
                      </svg>
                    ),
                  },
                  isMatched,
                  setSelectedTech
                )}
                <div className="squircle-tile ghost-tile" />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-8 mb-6 z-20 w-full max-w-5xl mx-auto flex items-center justify-center flex-wrap gap-2 sm:gap-2.5 px-2">
              {categories.map((c) => {
                const isActive = currentCategory === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCurrentCategory(c.id)}
                    className={`category-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border cursor-pointer shadow-sm ${
                      isActive
                        ? "active bg-[#0f172a] text-white border-[#0f172a] shadow-md"
                        : "border-[#e2e8f0] bg-white text-[#475569] hover:bg-[#f8fafc]"
                    }`}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[15px]">{c.icon}</span>
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Reviews / Testimonials Section */}
        <section
          id="reviews"
          className="relative w-full py-12 sm:py-16 bg-white overflow-hidden border-t border-[#f1f3f7] select-none"
        >
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#e0f2fe]/40 blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] rounded-full bg-[#f3e8ff]/35 blur-[130px] pointer-events-none" />

          <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10 flex flex-col items-center">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f8fafc] border border-[#e2e8f0] text-[#444748] text-[11px] uppercase tracking-wider mb-3 shadow-sm font-semibold">
                <svg className="w-3.5 h-3.5 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                </svg>
                <span>FEATURED REVIEWS &amp; KIND WORDS</span>
                <svg className="w-3.5 h-3.5 text-[#0284c7]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#0f172a] font-bold tracking-tight">
                Kind Words From People I've Worked With
              </h2>
              <p className="text-[#64748b] text-xs sm:text-sm md:text-base leading-relaxed mt-2 w-full text-center">
                Real feedback from the people and teams I've collaborated with to bring digital
                solutions to life.
              </p>
            </div>

            {/* 3D Stack Carousel Stage */}
            <div className="relative w-full max-w-4xl mx-auto h-[440px] flex items-center justify-center">
              {testimonials.map((t, idx) => {
                const total = testimonials.length;
                let diff = (idx - currentTestimonial) % total;
                if (diff < 0) diff += total;

                let cardClasses = "";
                let styleObj: React.CSSProperties = {};

                if (diff === 0) {
                  cardClasses =
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[390px] h-[370px] bg-white rounded-3xl p-8 border border-slate-200/80 shadow-[0_22px_45px_-12px_rgba(0,0,0,0.14)] z-30 transition-all duration-500 ease-out flex flex-col justify-between cursor-pointer";
                  styleObj = { zIndex: 30 };
                } else if (diff === 1) {
                  cardClasses =
                    "absolute top-1/2 left-[calc(50%+130px)] -translate-x-1/2 -translate-y-1/2 w-[370px] h-[350px] bg-white rounded-3xl p-8 border border-slate-200/70 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08)] z-10 rotate-[5deg] scale-95 opacity-90 transition-all duration-500 ease-out flex flex-col justify-between cursor-pointer";
                  styleObj = { zIndex: 10 };
                } else {
                  cardClasses =
                    "absolute top-1/2 left-[calc(50%-130px)] -translate-x-1/2 -translate-y-1/2 w-[370px] h-[350px] bg-white rounded-3xl p-8 border border-slate-200/70 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.08)] z-10 -rotate-[5deg] scale-95 opacity-90 transition-all duration-500 ease-out flex flex-col justify-between cursor-pointer";
                  styleObj = { zIndex: 10 };
                }

                return (
                  <div
                    key={t.author}
                    className={cardClasses}
                    style={styleObj}
                    onClick={() => {
                      if (currentTestimonial !== idx) setCurrentTestimonial(idx);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-6xl leading-none font-serif text-[#0f172a] font-black select-none opacity-90 block -mb-2">
                        “
                      </span>
                    </div>
                    <p className="text-[#334155] text-sm sm:text-[15px] leading-relaxed italic my-auto">
                      {t.quote}
                    </p>
                    <div className="pt-4 border-t border-[#f1f3f7] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.gradient} text-white flex items-center justify-center font-bold text-xs shadow-sm shrink-0`}
                        >
                          {t.initials}
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-sm font-bold text-[#1b1c1c] leading-tight">
                            {t.author}
                          </span>
                          <span className="text-xs text-[#64748b] font-medium leading-tight mt-0.5">
                            {t.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Testimonials Controls */}
            <div className="mt-4 flex items-center justify-center gap-5 z-20 relative">
              <button
                aria-label="Previous testimonial"
                onClick={() =>
                  setCurrentTestimonial(
                    (prev) => (prev - 1 + testimonials.length) % testimonials.length
                  )
                }
                className="w-10 h-10 rounded-full bg-white border border-[#cbd5e1] text-[#1b1c1c] hover:bg-[#f8fafc] flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              </button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`test-dot rounded-full transition-all duration-300 cursor-pointer ${
                      i === currentTestimonial
                        ? "w-7 h-2 bg-[#0f172a]"
                        : "w-2 h-2 bg-neutral-300 hover:bg-neutral-400"
                    }`}
                    type="button"
                  />
                ))}
              </div>
              <button
                aria-label="Next testimonial"
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-[#0f172a] text-white hover:bg-neutral-800 flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* ================= PRIORITY 5: PROJECTS (TOP PROJECTS SHOWCASE) ================= */}
        <section id="projects" className="relative w-full py-20 bg-[#f8fafc] border-t border-slate-200/80 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0067f0] text-xs font-bold uppercase tracking-widest mb-3">
                  <Boxes className="w-3.5 h-3.5" />
                  <span>05 // Selected Systems Shipped</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#09244b] tracking-tight">
                  Featured Top Projects
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-2 max-w-xl">
                  A curated selection of autonomous AI platforms, healthcare ecosystems, and real-time integration architectures.
                </p>
              </div>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black text-white text-xs font-semibold hover:bg-neutral-800 transition-colors shadow-sm shrink-0"
              >
                <span>View Full Project Directory (20+)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 3 Top Featured Project Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Project 1: Northlane Studio */}
              <div className="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden border-b border-slate-100">
                  <img
                    src="/northlane/northlane.png"
                    alt="Northlane Studio"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      AI Commerce
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                      2026.08
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#09244b] group-hover:text-blue-600 transition-colors leading-snug">
                      Northlane Studio — Autonomous AI-Driven Commerce
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Luxury Scandinavian e-commerce platform with a sub-second Groq LLaMA 3.3 70B AI shopping assistant, autonomous order dispatch, and Recharts executive analytics.
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600 font-mono">
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="block text-slate-400 text-[10px]">AI LATENCY</span>
                        <strong className="text-blue-600">&lt;800ms Groq</strong>
                      </div>
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="block text-slate-400 text-[10px]">DISPATCH</span>
                        <strong className="text-emerald-600">100% Automated</strong>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-1.5 flex-wrap">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">TanStack Start</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">Groq 70B</span>
                    </div>
                    <a
                      href="https://northlane-studio.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 2: Lumina Clinical Orchestration & RAG Engine */}
              <div className="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-100 p-3 flex items-center justify-center">
                  <div className="w-full h-full bg-[#0a192f] rounded-lg border border-slate-800 p-4 flex flex-col justify-between text-white font-mono text-xs">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>N8N_CLINICAL_ORCHESTRATOR.TS</span>
                      <span className="text-emerald-400 font-bold">● 8 WORKFLOWS LIVE</span>
                    </div>
                    <div className="space-y-1.5 py-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Allergy Triage:</span>
                        <span className="text-emerald-400 font-bold">&lt; 3s Alert Direct</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Vector Search:</span>
                        <span className="text-blue-400 font-bold">768-dim RAG</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Silent Failures:</span>
                        <span className="text-purple-400 font-bold">0% Monitored</span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      Slack Block Kit → #clinical-urgent-alerts
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      AI Workflow
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-600/90 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                      2026.08
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#09244b] group-hover:text-blue-600 transition-colors leading-snug">
                      Lumina Dental — Clinical Orchestration &amp; RAG
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Autonomous 8-workflow medical operations engine in n8n integrating Google Gemini 1.5, Supabase pgvector, and Slack Block Kit alert triage.
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600 font-mono">
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="block text-slate-400 text-[10px]">ALLERGY TRIAGE</span>
                        <strong className="text-emerald-600">&lt;3s Direct Alert</strong>
                      </div>
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="block text-slate-400 text-[10px]">RAG VECTOR</span>
                        <strong className="text-purple-600">768-dim Supabase</strong>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-1.5 flex-wrap">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">n8n Engine</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">Gemini 1.5</span>
                    </div>
                    <a
                      href="https://luminadentalcarestudio.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project 3: AlertPoint / Café Ops Telegram Automation */}
              <div className="flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-100 p-3 flex items-center justify-center">
                  <div className="w-full h-full bg-[#111c2e] rounded-lg border border-slate-800 p-4 flex flex-col justify-between text-white font-mono text-xs">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>TELEGRAM_RAG_BOT.EXE</span>
                      <span className="text-cyan-400 font-bold">● ACTIVE GATEWAY</span>
                    </div>
                    <div className="space-y-1.5 py-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Turnaround:</span>
                        <span className="text-cyan-400 font-bold">&lt; 1.2s Response</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Conversational:</span>
                        <span className="text-emerald-400 font-bold">Natural Ordering</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Inventory Sync:</span>
                        <span className="text-amber-400 font-bold">Real-Time DB</span>
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-500 truncate">
                      Webhook Listener → Supabase Vector Store
                    </div>
                  </div>
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      Bot &amp; AI
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-600/90 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                      2026.07
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#09244b] group-hover:text-blue-600 transition-colors leading-snug">
                      Café Operations Telegram &amp; AI RAG Suite
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      High-throughput Telegram concierge bot with conversational menu search, live order intake, and dynamic inventory synchronization.
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-600 font-mono">
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="block text-slate-400 text-[10px]">RESPONSE TIME</span>
                        <strong className="text-cyan-600">&lt;1.2s Turnaround</strong>
                      </div>
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="block text-slate-400 text-[10px]">MENU SEARCH</span>
                        <strong className="text-emerald-600">Vector RAG</strong>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex gap-1.5 flex-wrap">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">Telegram API</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">Node.js</span>
                    </div>
                    <a
                      href="https://github.com/brybryson"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PRIORITY 6: CONTACT (INQUIRY EXPERIENCE) ================= */}
        <section id="contact-inquiry" className="relative w-full py-20 bg-white border-t border-slate-200/80 overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-widest mb-3">
                <Send className="w-3.5 h-3.5 text-blue-600" />
                <span>06 // Start a Conversation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#09244b] tracking-tight">
                Have a System to Build or Scale? Let&apos;s Discuss.
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-2.5">
                Whether you need a full-stack platform, an autonomous AI pipeline, or high-performance architectural engineering, select your scope below to reach out directly.
              </p>
            </div>

            {/* Scope Selector Chips */}
            <div className="max-w-4xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block text-center mb-3">
                Select Your Project Focus:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {[
                  "Full-Stack Web App",
                  "AI & LLM Workflow Automation",
                  "Mobile Application",
                  "System Integration & Cloud DB",
                  "Performance & E2E Testing",
                ].map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setSelectedInquiryScope(scope)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedInquiryScope === scope
                        ? "bg-blue-600 text-white shadow-md scale-105"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            {/* Dual Column Inquiry Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-4xl mx-auto">
              {/* Left Action Box */}
              <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider block mb-1">
                    PROJECT INQUIRY READY
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#09244b]">
                    Let&apos;s engineer {selectedInquiryScope}.
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-2">
                    Open to Web Developer, Full-Stack, and AI Automation engineering roles — full-time, contract, or high-impact freelance projects.
                  </p>

                  <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200/80 text-xs text-slate-700 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 font-mono block">INQUIRY SUBJECT:</span>
                      <span className="font-semibold text-slate-900">Project Discussion: {selectedInquiryScope}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">PRE-CONFIGURED</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:bryantiversonmelliza03@gmail.com?subject=${encodeURIComponent(
                      `Project Inquiry: ${selectedInquiryScope}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800 transition-colors shadow-md"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Inquiry Email</span>
                  </a>
                  <a
                    href="https://bryant-melliza.vercel.app/resume/Bryant_Melliza_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-100 transition-colors shadow-xs"
                  >
                    <Download className="w-4 h-4 text-slate-500" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right Channels Card */}
              <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-4">
                    DIRECT REACHABILITY
                  </h4>
                  <ul className="space-y-3.5 text-xs text-slate-700">
                    <li className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <a href="mailto:bryantiversonmelliza03@gmail.com" className="hover:text-blue-600 font-medium truncate">
                        bryantiversonmelliza03@gmail.com
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <a href="tel:+639398170375" className="hover:text-emerald-600 font-medium">
                        +63 939 817 0375
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" />
                      </span>
                      <span className="font-medium">Caloocan City, Philippines</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
                        <Github className="w-4 h-4" />
                      </span>
                      <a href="https://github.com/brybryson" target="_blank" rel="noreferrer" className="hover:text-blue-600 font-medium">
                        github.com/brybryson
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shrink-0">
                        <Linkedin className="w-4 h-4" />
                      </span>
                      <a href="https://www.linkedin.com/in/bryant-iverson-melliza-6759b8292" target="_blank" rel="noreferrer" className="hover:text-blue-600 font-medium">
                        LinkedIn Profile ↗
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-400">
                  Typical response latency: &lt; 12 hours
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Site Footer from bryant-hero-footer.html */}
      <footer className="site-footer" id="contact">
        <section className="footer-cta-card" aria-labelledby="footer-cta-title">
          <div className="cta-atmosphere" aria-hidden="true">
            <div className="stars" />
            <i className="beam b1" />
            <i className="beam b2" />
            <i className="beam b3" />
            <i className="beam b4" />
          </div>
          <svg className="cta-cube c1" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube" />
          </svg>
          <svg className="cta-cube c2" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube" />
          </svg>
          <svg className="cta-cube c3" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube" />
          </svg>
          <svg className="cta-cube c4" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube" />
          </svg>
          <svg className="cta-cube c5" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube" />
          </svg>
          <svg className="cta-cube c6" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube" />
          </svg>
          <div className="footer-cta">
            <h2 id="footer-cta-title">
              <span>Let&apos;s build something</span>
              <br />
              <em>meaningful together.</em>
            </h2>
            <p>
              Whether it&apos;s a business challenge, a fresh idea, or a system that needs a smarter way forward, I&apos;d love to hear about it. Let&apos;s turn it into something that works.
            </p>
            <div className="footer-cta-actions">
              <a
                className="hero-action-primary"
                href="mailto:bryantiversonmelliza03@gmail.com?subject=Project%20Inquiry"
              >
                Start a Conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <div className="footer-lower">
          <div className="footer-main">
            <div className="footer-brand-column">
              <a className="footer-brand" href="#top" aria-label="Bryant Melliza — home">
                <svg className="brand-logo" viewBox="0 0 320 470" aria-hidden="true">
                  <use href="#bm-white" width="320" height="470" />
                </svg>
              </a>
              <p className="footer-description">
                Independent digital solutions developer building thoughtful web, mobile, and intelligent systems that help businesses move forward.
              </p>
              <div className="footer-socials" aria-label="Social links">
                <a
                  href="https://github.com/brybryson"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/bryant-iverson-melliza-6759b8292"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
                  </svg>
                </a>
                <a
                  href="mailto:bryantiversonmelliza03@gmail.com?subject=Project%20Inquiry"
                  aria-label="Email Bryant"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m4 7.5 8 6 8-6" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              <a href="#top">Home</a>
              <Link to="/home">Selected Work</Link>
              <a href="#solutions">Problems I Solve</a>
              <a href="#services-section">Services</a>
            </div>
            <div className="footer-column">
              <h3>Discover</h3>
              <a href="#stack">Technologies</a>
              <a href="#reviews">Testimonials</a>
              <Link to="/experience">About</Link>
              <a href="#contact">Let&apos;s Talk</a>
            </div>
            <div className="footer-column">
              <h3>Get in Touch</h3>
              <a
                className="footer-contact-link"
                href="mailto:bryantiversonmelliza03@gmail.com?subject=Project%20Inquiry"
              >
                <b>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </b>
                <span>Discuss a project</span>
              </a>
              <a
                className="footer-contact-link"
                href="https://github.com/brybryson"
                target="_blank"
                rel="noreferrer"
              >
                <b>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </b>
                <span>GitHub profile</span>
              </a>
              <a
                className="footer-contact-link"
                href="https://www.linkedin.com/in/bryant-iverson-melliza-6759b8292"
                target="_blank"
                rel="noreferrer"
              >
                <b>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0z" />
                  </svg>
                </b>
                <span>LinkedIn profile</span>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026 <strong>Bryant Melliza.</strong> All rights reserved.
            </span>
            <div className="footer-legal">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Back to top ↑
              </a>
              <a href="#contact">Let&apos;s connect</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Detail Modal / Flyout Drawer */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          selectedTech ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedTech(null);
        }}
      >
        <div
          className={`relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#edf2f7] transform transition-transform duration-300 ${
            selectedTech ? "scale-100" : "scale-95"
          }`}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedTech(null)}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#f8fafc] hover:bg-[#edf2f7] flex items-center justify-center text-[#64748b] hover:text-[#1b1c1c] transition-colors cursor-pointer"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>

          {/* Modal Header Content */}
          <div className="flex items-center gap-4 mb-5">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${
                selectedTech?.bgClass || "bg-slate-100"
              }`}
            >
              {selectedTech?.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-[#1b1c1c]">{selectedTech?.name}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f1f5f9] text-[#475569] text-[10px] uppercase tracking-wider font-semibold">
                  {selectedTech?.cat}
                </span>
              </div>
            </div>
          </div>

          {/* Description Block */}
          <div className="mb-6">
            <span className="text-[11px] text-[#94a3b8] uppercase tracking-wider font-semibold block mb-1.5">
              Production Capabilities
            </span>
            <p className="text-sm text-[#475569] leading-relaxed">{selectedTech?.desc}</p>
          </div>

          {/* Companion Technologies */}
          <div className="pt-4 border-t border-[#edf2f7]">
            <span className="text-[11px] text-[#94a3b8] uppercase tracking-wider font-semibold block mb-1">
              Commonly Paired With
            </span>
            <span className="text-xs text-[#1b1c1c] font-semibold">{selectedTech?.companions}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderTile(
  item: TechItem,
  isMatched: (item: TechItem) => boolean,
  setSelectedTech: (item: TechItem) => void
) {
  const matched = isMatched(item);
  return (
    <div key={item.id} className="tile-wrapper relative">
      <div
        onClick={() => setSelectedTech(item)}
        className={`squircle-tile tech-tile ${item.bgClass} cursor-pointer transition-all duration-300`}
        style={{
          opacity: matched ? 1 : 0.15,
          transform: matched ? undefined : "scale(0.92)",
          pointerEvents: matched ? "auto" : "none",
        }}
      >
        {item.icon}
      </div>
      <div className="tile-tooltip">
        <span className={`w-2 h-2 rounded-full ${item.dotColor}`} />
        <span>{item.tooltipLabel || item.name}</span>
      </div>
    </div>
  );
}
