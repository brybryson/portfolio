import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { CERTIFICATE_CATEGORIES, CERTIFICATES } from "@/data/certificates";

interface RoleItem {
  num: string;
  role: string;
  company: string;
  logo: string;
  period: string;
  duration: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
}

const ROLES: RoleItem[] = [
  {
    num: "01",
    role: "Freelance Full-Stack Developer & AI Automation Specialist",
    company: "Self-Employed",
    logo: "/images/experience/portfolio logo.png",
    period: "Jun 2024 → Present",
    duration: "2+ years",
    current: true,
    highlights: [
      "Architected end-to-end custom web & mobile platforms for business clients.",
      "Shipped scalable full-stack apps using Next.js 15, React 19, TypeScript, and Supabase.",
      "Integrated AI workflows and high-converting UI/UX funnels for faster delivery.",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Tailwind CSS"],
  },
  {
    num: "02",
    role: "Intern Developer",
    company: "OneNetworx Marketing",
    logo: "/images/experience/OneNetworx Logo.jpg",
    period: "May 2026 → Jun 2026",
    duration: "2 months",
    highlights: [
      "Engineered responsive insurance client portals with React, Vite, and Tailwind CSS.",
      "Built multi-step quote funnels with real-time PostgreSQL & serverless triggers.",
      "Migrated transactional email delivery to Gmail REST API via secure OAuth2.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Gmail OAuth2", "PostgreSQL"],
  },
  {
    num: "03",
    role: "Intern Developer",
    company: "JLabs Innovatech Inc.",
    logo: "/images/experience/JLABS-LOGO.png",
    period: "Mar 2026 → Apr 2026",
    duration: "2 months",
    highlights: [
      "Contributed to cross-platform mobile apps with React Native, Expo, and TypeScript.",
      "Integrated AI assistants using Anthropic Claude API with strict Zod validation.",
      "Collaborated in Agile sprints using ClickUp, Jira, and Git workflows.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Claude API", "Zod"],
  },
  {
    num: "04",
    role: "Software Developer Intern",
    company: "NLP Business Development Services",
    logo: "/images/experience/NLP LOGO.png",
    period: "Nov 2025 → Feb 2026",
    duration: "4 months",
    highlights: [
      "Built business management modules with React, Next.js, PostgreSQL, and Prisma ORM.",
      "Maintained legacy PHP & CodeIgniter workflows while modernizing UI accessibility.",
      "Accelerated team velocity with AI-assisted Bitbucket CI/CD workflows.",
    ],
    stack: ["React", "Next.js", "PostgreSQL", "Prisma ORM", "PHP"],
  },
];

interface HonorItem {
  title: string;
  sub: string;
  icon: string;
  featured?: boolean;
}

const UNI_HONORS: HonorItem[] = [
  { title: "Summa Cum Laude", sub: "Highest Latin academic honor", icon: "workspace_premium", featured: true },
  { title: "100% Merit Blue Scholar", sub: "Full tuition scholarship (all terms)", icon: "school", featured: true },
  { title: "Academic Excellence Award", sub: "Top-ranked IT Department award (2025–2026)", icon: "emoji_events" },
  { title: "Consistent Dean’s Lister", sub: "First Honor standing across all 4 years", icon: "star" },
  { title: "Chief Creative Officer", sub: "Google Developer Student Clubs NU Fairview", icon: "palette" },
  { title: "Champion — UI/UX & Networking", sub: "1st place in regional & campus competitions", icon: "military_tech" },
];

const HS_HONORS: HonorItem[] = [
  { title: "With High Honors", sub: "Graduated STEM Strand with distinction", icon: "workspace_premium", featured: true },
  { title: "Silver Seal of Excellence", sub: "Academic & leadership recognition", icon: "verified" },
  { title: "Special Citation in Journalism", sub: "Photojournalism, English category", icon: "photo_camera" },
];

export function ExperiencesEducation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNavSection, setActiveNavSection] = useState<"experiences" | "awards">("experiences");
  const [certCategory, setCertCategory] = useState<string>("All");
  const [certVisibleCount, setCertVisibleCount] = useState<number>(6);
  const [certLightboxIdx, setCertLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const updateActiveNav = () => {
      const awardsEl = document.getElementById("awards");
      if (!awardsEl) return;
      const rect = awardsEl.getBoundingClientRect();
      setActiveNavSection(rect.top <= window.innerHeight * 0.42 ? "awards" : "experiences");
    };

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    window.addEventListener("hashchange", updateActiveNav);
    return () => {
      window.removeEventListener("scroll", updateActiveNav);
      window.removeEventListener("hashchange", updateActiveNav);
    };
  }, []);

  const filteredCerts = useMemo(() => {
    if (certCategory === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === certCategory);
  }, [certCategory]);

  const displayedCerts = filteredCerts.slice(0, certVisibleCount);

  const timelineStageRef = useRef<HTMLDivElement | null>(null);
  const timelineSvgRef = useRef<SVGSVGElement | null>(null);
  const trunkBgRef = useRef<SVGPathElement | null>(null);
  const railBgRef = useRef<SVGPathElement | null>(null);
  const railInkRef = useRef<SVGPathElement | null>(null);
  const nodesLayerRef = useRef<SVGGElement | null>(null);
  const progressPillRef = useRef<HTMLDivElement | null>(null);
  const progressCurrentRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const stage = timelineStageRef.current;
    const svg = timelineSvgRef.current;
    const trunkBg = trunkBgRef.current;
    const railBg = railBgRef.current;
    const railInk = railInkRef.current;
    const nodesLayer = nodesLayerRef.current;
    const progressPill = progressPillRef.current;
    const progressCurrent = progressCurrentRef.current;
    if (!stage || !svg || !trunkBg || !railBg || !railInk || !nodesLayer) return;

    const rows = Array.from(stage.querySelectorAll<HTMLElement>(".timeline-row"));
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let stageHeight = 1000;
    let totalPathLength = 1000;
    let milestoneModels: {
      rowEl: HTMLElement;
      nodeGroup: SVGGElement;
      arcLen: number;
    }[] = [];
    let minInitialLength = 0;
    let currentLength = 0;
    let targetLength = 0;
    let isInitialized = false;
    let rafId = 0;

    function getPathLengthAtY(pathEl: SVGPathElement, maxLen: number, targetY: number) {
      let low = 0;
      let high = maxLen;
      for (let i = 0; i < 20; i++) {
        const mid = (low + high) * 0.5;
        const pt = pathEl.getPointAtLength(mid);
        if (pt.y < targetY) low = mid;
        else high = mid;
      }
      return (low + high) * 0.5;
    }

    function renderAtArcLength(drawnLen: number) {
      if (!railInk) return;
      const offset = Math.max(0, totalPathLength - drawnLen);
      railInk.style.strokeDashoffset = `${offset.toFixed(2)}`;

      let activeIdx = 0;
      milestoneModels.forEach((m, idx) => {
        const reached = drawnLen >= m.arcLen - 2;
        m.nodeGroup.classList.toggle("is-reached", reached);
        m.rowEl.classList.toggle("is-reached", reached);
        if (reached) activeIdx = idx;
      });

      if (progressCurrent) {
        progressCurrent.textContent = `0${activeIdx + 1}`;
      }
    }

    function buildTimelineGeometry() {
      if (!stage || !svg || !trunkBg || !railBg || !railInk || !nodesLayer) return;
      const stageRect = stage.getBoundingClientRect();
      const stageWidth = Math.max(1, Math.round(stageRect.width));
      stageHeight = Math.max(1, Math.round(stageRect.height));

      svg.setAttribute("width", `${stageWidth}`);
      svg.setAttribute("height", `${stageHeight}`);
      svg.setAttribute("viewBox", `0 0 ${stageWidth} ${stageHeight}`);

      const isDesktop = window.innerWidth >= 768;
      const cx = isDesktop ? Math.round(stageWidth / 2) : 16;

      nodesLayer.innerHTML = "";
      milestoneModels = [];
      trunkBg.setAttribute("d", `M ${cx} 0 L ${cx} ${stageHeight}`);

      const pathCommands = [`M ${cx} 0`];
      const nodeSpecs: { rowEl: HTMLElement; bx: number; cy: number }[] = [];

      rows.forEach((rowEl) => {
        const anchorEl = rowEl.querySelector<HTMLElement>(".role-header-anchor");
        if (!anchorEl) return;
        const anchorRect = anchorEl.getBoundingClientRect();
        const cy = Math.round(anchorRect.top - stageRect.top + anchorRect.height / 2);

        const isLeftRole = rowEl.dataset.side === "left";
        const bx = isDesktop ? (isLeftRole ? cx - 28 : cx + 28) : cx + 16;

        const forkStartY = Math.max(8, cy - 64);
        const branchStartY = Math.max(forkStartY + 18, cy - 26);
        const branchEndY = Math.min(stageHeight - 26, cy + 26);
        const mergeEndY = Math.min(stageHeight - 8, cy + 64);

        pathCommands.push(`L ${cx} ${forkStartY}`);
        pathCommands.push(
          `C ${cx} ${forkStartY + 16}, ${bx} ${branchStartY - 16}, ${bx} ${branchStartY}`
        );
        pathCommands.push(`L ${bx} ${branchEndY}`);
        pathCommands.push(
          `C ${bx} ${branchEndY + 16}, ${cx} ${mergeEndY - 16}, ${cx} ${mergeEndY}`
        );

        nodeSpecs.push({ rowEl, bx, cy });
      });

      pathCommands.push(`L ${cx} ${stageHeight}`);

      const fullPathD = pathCommands.join(" ");
      railBg.setAttribute("d", fullPathD);
      railInk.setAttribute("d", fullPathD);

      totalPathLength = railInk.getTotalLength();
      railInk.style.strokeDasharray = `${totalPathLength}`;

      const svgNs = "http://www.w3.org/2000/svg";
      nodeSpecs.forEach(({ rowEl, bx, cy }) => {
        const arcLen = getPathLengthAtY(railInk, totalPathLength, cy);
        const nodeGroup = document.createElementNS(svgNs, "g");
        nodeGroup.setAttribute("class", "node-group");

        const halo = document.createElementNS(svgNs, "circle");
        halo.setAttribute("cx", `${bx}`);
        halo.setAttribute("cy", `${cy}`);
        halo.setAttribute("r", "20");
        halo.setAttribute("fill", "#DBEAFE");
        halo.setAttribute("class", "node-halo");

        const ring = document.createElementNS(svgNs, "circle");
        ring.setAttribute("cx", `${bx}`);
        ring.setAttribute("cy", `${cy}`);
        ring.setAttribute("r", "10");
        ring.setAttribute("class", "node-ring");

        const core = document.createElementNS(svgNs, "circle");
        core.setAttribute("cx", `${bx}`);
        core.setAttribute("cy", `${cy}`);
        core.setAttribute("r", "4.5");
        core.setAttribute("class", "node-core");

        nodeGroup.appendChild(halo);
        nodeGroup.appendChild(ring);
        nodeGroup.appendChild(core);
        nodesLayer.appendChild(nodeGroup);

        milestoneModels.push({ rowEl, nodeGroup, arcLen });
      });

      if (milestoneModels.length > 0) {
        minInitialLength = Math.min(totalPathLength, milestoneModels[0].arcLen + 6);
      }

      if (prefersReducedMotion.matches) {
        currentLength = totalPathLength;
        targetLength = totalPathLength;
        renderAtArcLength(totalPathLength);
      } else if (!isInitialized) {
        currentLength = minInitialLength;
        targetLength = minInitialLength;
        renderAtArcLength(currentLength);
        isInitialized = true;
      }
    }

    function updateScrollTarget() {
      if (!stage || !railInk) return;
      const stageRect = stage.getBoundingClientRect();

      if (progressPill) {
        const inView = stageRect.top < window.innerHeight * 0.85 && stageRect.bottom > 100;
        progressPill.style.opacity = inView ? "1" : "0";
      }

      if (prefersReducedMotion.matches) {
        targetLength = totalPathLength;
        return;
      }

      const readingY = window.innerHeight * 0.56 - stageRect.top;
      if (readingY <= 0) {
        targetLength = minInitialLength;
        return;
      }
      if (readingY >= stageHeight) {
        targetLength = totalPathLength;
        return;
      }

      const mappedLen = getPathLengthAtY(railInk, totalPathLength, readingY);
      targetLength = Math.min(totalPathLength, Math.max(minInitialLength, mappedLen));
    }

    function animateSpine() {
      if (!prefersReducedMotion.matches) {
        currentLength += (targetLength - currentLength) * 0.14;
        if (Math.abs(targetLength - currentLength) < 0.1) {
          currentLength = targetLength;
        }
        renderAtArcLength(currentLength);
      }
      rafId = window.requestAnimationFrame(animateSpine);
    }

    const resizeObserver = new ResizeObserver(() => {
      buildTimelineGeometry();
      updateScrollTarget();
    });
    resizeObserver.observe(stage);

    const handleResize = () => {
      buildTimelineGeometry();
      updateScrollTarget();
    };

    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildTimelineGeometry();
        updateScrollTarget();
      });
    }

    buildTimelineGeometry();
    updateScrollTarget();
    rafId = window.requestAnimationFrame(animateSpine);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (certLightboxIdx === null) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      const total = filteredCerts.length;
      if (e.key === "Escape") setCertLightboxIdx(null);
      else if (e.key === "ArrowRight" && total > 1) {
        setCertLightboxIdx((prev) => (prev !== null ? (prev + 1) % total : 0));
      } else if (e.key === "ArrowLeft" && total > 1) {
        setCertLightboxIdx((prev) => (prev !== null ? (prev - 1 + total) % total : 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [certLightboxIdx, filteredCerts.length]);

  return (
    <div className="min-h-screen bg-white text-[#09244b] font-sans antialiased flex flex-col">
      <style>{EXPERIENCES_CSS}</style>

      {/* SVG Symbols */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="bm-full-exp" viewBox="350 150 320 470">
            <defs>
              <linearGradient id="bm-g-exp" x1="380" y1="170" x2="640" y2="600" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#5FBDFF" />
                <stop offset=".35" stopColor="#2A86FF" />
                <stop offset="1" stopColor="#1B55E0" />
              </linearGradient>
              <linearGradient id="bm-f-exp" x1="380" y1="494" x2="470" y2="590" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#D4EEFF" />
                <stop offset="1" stopColor="#8CCBFF" />
              </linearGradient>
            </defs>
            <path
              fill="url(#bm-g-exp)"
              d="M370 175 H434 A36 36 0 0 1 470 211 V345 H520 A122.5 122.5 0 0 1 520 590 H480 Q466 590 456 580 L370 494 Z"
            />
            <path
              fill="url(#bm-f-exp)"
              d="M370 494 H420 Q462 494 462 536 V566 Q462 588 480 590 Q466 590 456 580 Z"
            />
          </symbol>
          <symbol id="bm-white-exp" viewBox="350 150 320 470">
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
          <symbol id="cube-exp" viewBox="0 0 100 110">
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

      {/* Top Floating Navbar (Identical to /tech-reviews) */}
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto h-14 pl-4 pr-2 rounded-full bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,.15)] flex items-center justify-between gap-4">
          <Link to="/home" className="flex items-center gap-2.5 shrink-0" aria-label="Bryant Melliza — home">
            <svg className="h-8 w-auto aspect-[320/470] shrink-0" viewBox="0 0 320 470" aria-hidden="true">
              <use href="#bm-full-exp" width="320" height="470" />
            </svg>
            <span className="text-sm font-bold tracking-tight uppercase text-slate-900">Bryant Melliza</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Main">
            <Link className="hover:text-blue-600 transition" to="/home">Home</Link>
            <Link className="hover:text-blue-600 transition" to="/projects">Projects</Link>
            <Link
              className={
                activeNavSection === "experiences"
                  ? "text-blue-600 font-semibold transition"
                  : "hover:text-blue-600 transition"
              }
              to="/experiences-awards"
              aria-current={activeNavSection === "experiences" ? "page" : undefined}
            >
              Experiences
            </Link>
            <Link
              className={
                activeNavSection === "awards"
                  ? "text-blue-600 font-semibold transition"
                  : "hover:text-blue-600 transition"
              }
              to="/experiences-awards"
              hash="awards"
              aria-current={activeNavSection === "awards" ? "page" : undefined}
            >
              Awards
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 bg-white/90 text-slate-700 hover:text-slate-900 transition"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-outlined text-[18px]">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 bg-black text-white text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full hover:bg-neutral-800 transition shadow-sm font-medium"
            >
              Let&apos;s Talk <span className="material-symbols-outlined text-[14px]">north_east</span>
            </a>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden max-w-6xl mx-auto mt-2 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg flex flex-col gap-1 text-sm font-medium text-slate-700">
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/home" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/projects" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
            <Link
              className={`px-3 py-2 rounded-xl transition ${
                activeNavSection === "experiences"
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "hover:bg-slate-100"
              }`}
              to="/experiences-awards"
              onClick={() => setMobileMenuOpen(false)}
            >
              Experiences
            </Link>
            <Link
              className={`px-3 py-2 rounded-xl transition ${
                activeNavSection === "awards"
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "hover:bg-slate-100"
              }`}
              to="/experiences-awards"
              hash="awards"
              onClick={() => setMobileMenuOpen(false)}
            >
              Awards
            </Link>
            <a className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" href="#contact" onClick={() => setMobileMenuOpen(false)}>Let&apos;s Talk</a>
          </div>
        )}
      </header>

      {/* Midnight Hero Matching /tech-reviews & /featured-works */}
      <section className="hero" id="top">
        <div className="atmosphere" aria-hidden="true">
          <div className="stars" />
          <div className="cta-particles">
            <span className="cta-particle cp-1" />
            <span className="cta-particle cp-2" />
            <span className="cta-particle cp-3" />
            <span className="cta-particle cp-4" />
            <span className="cta-particle cp-5" />
            <span className="cta-particle cp-6" />
            <span className="cta-particle cp-7" />
            <span className="cta-particle cp-8" />
            <span className="cta-particle cp-9" />
            <span className="cta-particle cp-10" />
            <span className="cta-particle cp-11" />
            <span className="cta-particle cp-12" />
          </div>
          <i className="beam b1" />
          <i className="beam b2" />
          <i className="beam b3" />
          <i className="beam b4" />
        </div>
        <div className="glow" aria-hidden="true" />
        <div className="hero-copy pt-16 sm:pt-24 pb-24 sm:pb-28">
          <div className="fade-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#d6eaff] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5FBDFF] animate-pulse" />
            Career &amp; Academic Track
          </div>
          <h1 className="fade-in delay1">
            <span>Built in production.</span>
            <br />
            <span className="text-[#d6eaff]">Verified by results.</span>
          </h1>
          <p className="sub fade-in delay2">
            Four software developer roles, merit university honors, and industry-verified engineering credentials.
          </p>
          <div className="hero-actions fade-in delay3">
            <a className="hero-action-primary" href="#timeline">
              Explore Timeline <span aria-hidden="true">↓</span>
            </a>
            <a className="hero-action-secondary" href="#awards">
              Certifications &amp; Awards <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Floating Glass Metrics Bar (Bridging Hero into Content) */}
      <div className="relative z-10 -mt-12 sm:-mt-16 px-4 sm:px-6">
        <div className="max-w-[1160px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-[26px] bg-white border border-slate-200/90 shadow-[0_24px_60px_-20px_rgba(9,36,75,0.22)]">
          {[
            { value: "2+ yrs", label: "Freelance Experience", icon: "schedule" },
            { value: "4 Roles", label: "Developer Positions", icon: "work_outline" },
            { value: "100%", label: "Merit Blue Scholar", icon: "school" },
            { value: `${CERTIFICATES.length}+`, label: "Certifications & Honors", icon: "verified" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group/stat flex items-center gap-3 p-3 rounded-[18px] bg-[#f8faff] border border-slate-200/60 hover:border-blue-200 hover:bg-white hover:-translate-y-0.5 transition-all duration-250"
            >
              <span className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 text-[#0067f0] grid place-items-center shrink-0 shadow-xs transition-transform duration-300 group-hover/stat:rotate-12 group-hover/stat:scale-110">
                <span className="material-symbols-outlined text-[20px]">{stat.icon}</span>
              </span>
              <div className="min-w-0">
                <div className="text-lg sm:text-xl font-extrabold text-[#09244b] leading-tight">
                  {stat.value}
                </div>
                <div className="text-[11.5px] font-medium text-slate-500 truncate">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Timeline — Alternating Git Branch & Merge Spine */}
      <section className="py-20 sm:py-28 bg-white" id="timeline">
        <div className="exp-w">
          <div className="section-head mb-16" style={{ width: "100%" }}>
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f7fe] border border-blue-100 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0067f0] mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0067f0]" aria-hidden="true" />
                Experience &amp; History
              </span>
              <h2>Career Timeline</h2>
            </div>
            <p>
              Four developer roles across SaaS, insurtech, mobile AI, and client product delivery.
            </p>
          </div>

          <div className="relative">
            <div ref={timelineStageRef} id="timeline-stage" className="relative">
              {/* Scroll-Driven Git Branch & Merge SVG Spine Overlay */}
              <svg
                ref={timelineSvgRef}
                id="timeline-svg"
                className="absolute inset-0 pointer-events-none z-10 overflow-visible"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  ref={trunkBgRef}
                  stroke="#e2e8f0"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  ref={railBgRef}
                  stroke="#cbd5e1"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  ref={railInkRef}
                  className="timeline-ink-path"
                  stroke="#0067f0"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g ref={nodesLayerRef} />
              </svg>

              {/* 4 Alternating Roles */}
              <div className="relative z-20 flex flex-col space-y-14 sm:space-y-20">
                {ROLES.map((r, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <article
                      key={`${r.company}-${r.num}`}
                      className="timeline-row grid grid-cols-[52px_1fr] md:grid-cols-[1fr_112px_1fr] items-start"
                      data-side={isLeft ? "left" : "right"}
                    >
                      <div className="col-start-1 row-start-1 md:col-start-2 h-full" aria-hidden="true" />

                      <div
                        className={`timeline-card group/role col-start-2 ${
                          isLeft
                            ? "md:col-start-1 md:ml-auto md:mr-2"
                            : "md:col-start-3 md:mr-auto md:ml-2"
                        } md:row-start-1 text-left max-w-[590px] w-full rounded-[24px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-[0_14px_40px_-20px_rgba(9,36,75,0.14)] transition-all duration-300`}
                      >
                        <div className="role-header-anchor flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2.5 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                            <span className="step-badge tabular-nums px-2.5 py-1 rounded-lg text-[12px] font-bold transition-colors duration-300">
                              {r.num}
                            </span>
                            <span>{r.period}</span>
                          </div>
                          {r.current && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11px] font-bold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>

                        <div className="mt-4 flex items-start gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#f8faff] border border-slate-200/90 p-1.5 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden transition-transform duration-300 group-hover/role:-rotate-6 group-hover/role:scale-110">
                            <img
                              src={r.logo}
                              alt={`${r.company} logo`}
                              className="w-full h-full object-contain rounded-lg"
                            />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-bold text-[22px] sm:text-[25px] leading-[1.2] text-[#09244b] text-left tracking-[-0.02em]">
                              {r.role}
                            </h3>
                            <p className="mt-1 font-semibold text-[15px] sm:text-[15.5px] text-[#0067f0] text-left">
                              {r.company}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-5 space-y-3 text-left">
                          {r.highlights.map((item) => (
                            <li
                              key={item}
                              className="grid grid-cols-[14px_1fr] gap-x-2.5 items-start"
                            >
                              <span
                                className="bullet-dot w-2 h-2 mt-[8px] rounded-full"
                                aria-hidden="true"
                              />
                              <span className="text-[15px] sm:text-[15.5px] font-normal leading-[1.65] text-slate-600">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                          {r.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-lg bg-[#f4f7fe] border border-blue-100/80 text-[12px] font-semibold text-[#09244b]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Floating Bottom-Right Progress Pill */}
        <div
          ref={progressPillRef}
          className="fixed bottom-5 right-5 z-40 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur border border-slate-200/80 text-xs font-medium text-slate-600 tabular-nums shadow-sm transition-opacity duration-300 pointer-events-none opacity-0"
          aria-live="polite"
        >
          <span ref={progressCurrentRef} className="font-semibold text-[#0067f0]">
            01
          </span>
          <span className="mx-1 text-slate-400">/</span>
          <span>0{ROLES.length}</span>
        </div>
      </section>

      {/* Education & Honors — Compact Balanced Ice Blue Band */}
      <section className="py-16 sm:py-20 bg-[#f8faff] border-y border-slate-200/80" id="education">
        <div className="exp-w">
          <div className="section-head mb-10" style={{ width: "100%" }}>
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-100 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0067f0] mb-3 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0067f0]" aria-hidden="true" />
                Academic Background
              </span>
              <h2>Education &amp; Honors</h2>
            </div>
            <p>
              University honors, full merit scholarship standing, and STEM distinction.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* National University — Fairview */}
            <article className="group/school lg:col-span-7 flex flex-col p-4 sm:p-5 rounded-[24px] bg-white border border-slate-200/90 shadow-[0_14px_36px_-20px_rgba(9,36,75,0.12)] hover:shadow-[0_20px_48px_-20px_rgba(0,103,240,0.16)] hover:border-blue-200 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-[#f8faff] border border-slate-200/90 p-2 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden transition-transform duration-300 group-hover/school:-rotate-6 group-hover/school:scale-105">
                  <img
                    src="/images/education/NU LOGO.png"
                    alt="National University Fairview logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#0067f0]/10 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0067f0] mb-1.5">
                    College · 2022 — 2026
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#09244b] leading-tight tracking-tight">
                    National University — Fairview
                  </h3>
                  <p className="text-[13.5px] text-slate-600 mt-0.5 leading-snug">
                    BS Information Technology — Specialization in Mobile &amp; Internet Technologies
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 flex-1">
                {UNI_HONORS.map((h) => (
                  <div
                    key={h.title}
                    className={`group/honor flex items-start gap-3 p-3 rounded-xl border transition-all duration-250 hover:-translate-y-0.5 hover:shadow-xs ${
                      h.featured
                        ? "bg-gradient-to-br from-[#EDF5FF] to-[#f8faff] border-[#0067f0]/25 hover:border-[#0067f0]/45"
                        : "bg-[#f8faff]/65 hover:bg-white border-slate-200/80 hover:border-blue-200"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 transition-transform duration-300 group-hover/honor:rotate-12 group-hover/honor:scale-110 ${
                        h.featured
                          ? "bg-[#0067f0] text-white shadow-xs"
                          : "bg-white border border-slate-200/90 text-[#0067f0]"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">{h.icon}</span>
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold text-[#09244b] leading-snug">
                        {h.title}
                      </div>
                      <div className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                        {h.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Caloocan National Science & Technology HS */}
            <article className="group/school lg:col-span-5 flex flex-col p-4 sm:p-5 rounded-[24px] bg-white border border-slate-200/90 shadow-[0_14px_36px_-20px_rgba(9,36,75,0.12)] hover:shadow-[0_20px_48px_-20px_rgba(0,103,240,0.16)] hover:border-blue-200 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-[#f8faff] border border-slate-200/90 p-2 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden transition-transform duration-300 group-hover/school:-rotate-6 group-hover/school:scale-105">
                  <img
                    src="/images/education/CNSTHS.png"
                    alt="Caloocan National Science & Technology High School logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#0067f0]/10 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#0067f0] mb-1.5">
                    Senior High School · 2022
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#09244b] leading-tight tracking-tight">
                    Caloocan Nat’l Science &amp; Tech HS
                  </h3>
                  <p className="text-[13.5px] text-slate-600 mt-0.5 leading-snug">
                    Science, Technology, Engineering &amp; Mathematics (STEM)
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-4 flex-1 justify-between">
                {HS_HONORS.map((h) => (
                  <div
                    key={h.title}
                    className={`group/honor flex items-center gap-3 p-3 rounded-xl border transition-all duration-250 flex-1 hover:-translate-y-0.5 hover:shadow-xs ${
                      h.featured
                        ? "bg-gradient-to-br from-[#EDF5FF] to-[#f8faff] border-[#0067f0]/25 hover:border-[#0067f0]/45"
                        : "bg-[#f8faff]/65 hover:bg-white border-slate-200/80 hover:border-blue-200"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 transition-transform duration-300 group-hover/honor:rotate-12 group-hover/honor:scale-110 ${
                        h.featured
                          ? "bg-[#0067f0] text-white shadow-xs"
                          : "bg-white border border-slate-200/90 text-[#0067f0]"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">{h.icon}</span>
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold text-[#09244b] leading-snug">
                        {h.title}
                      </div>
                      <div className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                        {h.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Certifications & Awards Section — White Band */}
      <section className="py-20 sm:py-24 bg-white" id="awards">
        <div className="exp-w">
          <div className="section-head mb-8" style={{ width: "100%" }}>
            <h2>Certifications &amp; Awards</h2>
            <p>
              Verified credentials spanning n8n automation, API engineering, Agile Scrum, and technical leadership.
            </p>
          </div>

          {/* Filter Pills with Material Icons matching /tech-reviews */}
          <div className="mb-10 flex items-center justify-center flex-wrap gap-2">
            {CERTIFICATE_CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((c) => c.category === cat).length;
              const isSelected = certCategory === cat;
              const certIcons: Record<string, string> = {
                All: "apps",
                "Automation & AI": "bolt",
                "Software Dev & API": "code",
                "Project Management & Agile": "view_quilt",
                "Testing & QA": "verified",
                "Soft Skills & Leadership": "groups",
                "Data Privacy & Governance": "shield",
              };
              const icon = certIcons[cat] || "label";
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCertCategory(cat);
                    setCertVisibleCount(6);
                  }}
                  className={`category-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer shadow-xs transition-all ${
                    isSelected
                      ? "bg-[#09244b] text-white border-[#09244b] shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#09244b]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {icon}
                  </span>
                  <span>{cat}</span>
                  <span className={`text-[11px] ${isSelected ? "text-slate-300" : "text-slate-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3-Column Concentric Certificates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedCerts.map((cert, idx) => (
              <article
                key={`${cert.title}-${idx}`}
                onClick={() => setCertLightboxIdx(idx)}
                className="group flex flex-col p-3 rounded-[24px] bg-white border border-slate-200/90 shadow-[0_8px_24px_-12px_rgba(9,36,75,0.08)] hover:-translate-y-1 hover:border-blue-300 hover:shadow-[0_18px_36px_-14px_rgba(0,103,240,0.16)] transition-all duration-300 cursor-pointer"
              >
                <div className="relative aspect-[16/10] rounded-[15px] overflow-hidden border border-slate-100 bg-[#f8faff] p-2.5 flex items-center justify-center">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col flex-1 px-2.5 pt-4 pb-2">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0067f0]">
                      {cert.category}
                    </span>
                    <span className="text-[11.5px] font-medium text-slate-400">{cert.date}</span>
                  </div>
                  <h3 className="text-[16px] font-bold text-[#09244b] leading-snug line-clamp-2 group-hover:text-[#0067f0] transition-colors">
                    {cert.title}
                  </h3>
                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="truncate font-medium">{cert.issuer}</span>
                    <span className="text-[#0067f0] font-semibold shrink-0">View ↗</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredCerts.length > 6 && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <span className="text-xs text-slate-500">
                Showing {displayedCerts.length} of {filteredCerts.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (certVisibleCount < filteredCerts.length) {
                    setCertVisibleCount((prev) => Math.min(prev + 3, filteredCerts.length));
                  } else {
                    setCertVisibleCount(6);
                    document.getElementById("awards")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="px-7 py-2.5 rounded-full bg-white border border-[#cfe0f6] text-[#09244b] text-xs font-bold hover:bg-[#0067f0] hover:border-[#0067f0] hover:text-white transition-all cursor-pointer shadow-xs"
              >
                {certVisibleCount < filteredCerts.length ? "Show more" : "Show less"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Certificate Preview Lightbox */}
      {certLightboxIdx !== null && filteredCerts[certLightboxIdx] && (() => {
        const cert = filteredCerts[certLightboxIdx];
        const total = filteredCerts.length;
        return (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#09244b]/40 backdrop-blur-md animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-label={cert.title}
            onClick={() => setCertLightboxIdx(null)}
          >
            <div
              className="w-full max-w-4xl rounded-[26px] bg-white border border-slate-200/90 shadow-[0_32px_80px_-20px_rgba(9,36,75,0.3)] overflow-hidden flex flex-col max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-b border-slate-100">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="px-2.5 py-1 rounded-full bg-[#EDF5FF] text-[#0067f0] text-xs font-bold tabular-nums shrink-0">
                    {certLightboxIdx + 1} / {total}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#09244b] truncate">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous certificate"
                        onClick={() => setCertLightboxIdx((certLightboxIdx - 1 + total) % total)}
                        className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[#09244b] grid place-items-center transition cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                      </button>
                      <button
                        type="button"
                        aria-label="Next certificate"
                        onClick={() => setCertLightboxIdx((certLightboxIdx + 1) % total)}
                        className="w-8 h-8 rounded-full bg-[#09244b] hover:bg-[#0067f0] text-white grid place-items-center transition cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label="Close certificate preview"
                    onClick={() => setCertLightboxIdx(null)}
                    className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[#09244b] grid place-items-center transition cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 bg-[#f8faff] flex items-center justify-center">
                <div className="w-full aspect-[16/10] max-h-[68vh] rounded-[18px] bg-white border border-slate-200/90 p-2 shadow-sm overflow-hidden flex items-center justify-center">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain rounded-[12px]"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Footer matching /tech-reviews */}
      <footer className="site-footer" id="contact">
        <section className="footer-cta-card" aria-labelledby="exp-cta-title">
          <div className="cta-atmosphere" aria-hidden="true">
            <div className="stars" />
            <div className="cta-particles">
              <span className="cta-particle cp-1" />
              <span className="cta-particle cp-2" />
              <span className="cta-particle cp-3" />
              <span className="cta-particle cp-4" />
              <span className="cta-particle cp-5" />
              <span className="cta-particle cp-6" />
              <span className="cta-particle cp-7" />
              <span className="cta-particle cp-8" />
              <span className="cta-particle cp-9" />
              <span className="cta-particle cp-10" />
              <span className="cta-particle cp-11" />
              <span className="cta-particle cp-12" />
            </div>
            <i className="beam b1" />
            <i className="beam b2" />
            <i className="beam b3" />
            <i className="beam b4" />
          </div>
          <svg className="cta-cube c1" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-exp" />
          </svg>
          <svg className="cta-cube c2" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-exp" />
          </svg>
          <svg className="cta-cube c3" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-exp" />
          </svg>
          <svg className="cta-cube c4" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-exp" />
          </svg>
          <div className="footer-cta">
            <h2 id="exp-cta-title">
              <span>Let&apos;s build something</span>
              <br />
              <span className="text-[#d6eaff]">meaningful together.</span>
            </h2>
            <p>
              Whether tackling a business challenge, exploring a fresh idea, or scaling a complex system — let&apos;s turn it into software that works.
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
              <Link className="footer-brand" to="/home" aria-label="Bryant Melliza — home">
                <svg className="brand-logo" viewBox="0 0 320 470" aria-hidden="true">
                  <use href="#bm-white-exp" width="320" height="470" />
                </svg>
              </Link>
              <p className="footer-description">
                Independent digital solutions developer building thoughtful web, mobile, and intelligent systems that help businesses move forward.
              </p>
              <div className="footer-socials" aria-label="Social links">
                <a href="https://github.com/brybryson" target="_blank" rel="noreferrer" aria-label="GitHub">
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
                <a href="mailto:bryantiversonmelliza03@gmail.com?subject=Project%20Inquiry" aria-label="Email Bryant">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m4 7.5 8 6 8-6" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-column">
              <h3>Explore</h3>
              <Link to="/home">Home</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/home" hash="problems">Problems I Solve</Link>
              <Link to="/home" hash="services">How I Work</Link>
            </div>

            <div className="footer-column">
              <h3>Discover</h3>
              <Link to="/home" hash="stack">Technologies</Link>
              <Link to="/home" hash="reviews">Testimonials</Link>
              <Link to="/experiences-awards">Experiences</Link>
              <Link to="/experiences-awards" hash="awards">Awards</Link>
            </div>

            <div className="footer-column">
              <h3>Contact</h3>
              <a className="footer-contact-link" href="mailto:bryantiversonmelliza03@gmail.com?subject=Project%20Inquiry">
                <b>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m4 7.5 8 6 8-6" />
                  </svg>
                </b>
                <span>bryantiversonmelliza03@gmail.com</span>
              </a>
              <a className="footer-contact-link" href="tel:+639398170375">
                <b>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </b>
                <span>+63 939 817 0375</span>
              </a>
              <div className="footer-contact-link cursor-default">
                <b>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </b>
                <span>Caloocan City, PH</span>
              </div>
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
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const EXPERIENCES_CSS = `
.exp-w { width: min(1360px, calc(100% - 48px)); margin: 0 auto; }
@media (max-width: 640px) { .exp-w { width: calc(100% - 32px); } }

.timeline-ink-path {
  filter: drop-shadow(0 0 8px rgba(0, 103, 240, 0.35));
}

.timeline-row {
  opacity: 0.14;
  filter: blur(2px);
  transition:
    opacity 620ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 760ms cubic-bezier(0.34, 1.32, 0.64, 1),
    filter 520ms ease;
  will-change: opacity, transform, filter;
}
.timeline-row[data-side="left"] {
  transform: translate3d(-52px, 28px, 0) scale(0.92);
}
.timeline-row[data-side="right"] {
  transform: translate3d(52px, 28px, 0) scale(0.92);
}
.timeline-row.is-reached {
  opacity: 1;
  filter: blur(0px);
  transform: translate3d(0, 0, 0) scale(1);
}

.timeline-card {
  transition:
    border-color 360ms ease,
    box-shadow 420ms ease,
    transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
}
.timeline-row.is-reached .timeline-card {
  border-color: rgba(0, 103, 240, 0.3);
  box-shadow: 0 24px 54px -22px rgba(0, 103, 240, 0.22);
}
.timeline-row.is-reached .timeline-card:hover {
  transform: translateY(-4px);
  border-color: rgba(0, 103, 240, 0.5);
  box-shadow: 0 28px 60px -20px rgba(0, 103, 240, 0.28);
}

.step-badge {
  background-color: #f1f5f9;
  color: #64748b;
}
.timeline-row.is-reached .step-badge {
  background-color: #0067f0;
  color: #ffffff;
  box-shadow: 0 6px 14px -4px rgba(0, 103, 240, 0.45);
}

.node-halo {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  transform: scale(0.25);
  transition: opacity 360ms ease, transform 560ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.node-group.is-reached .node-halo {
  opacity: 1;
  transform: scale(1);
}

.node-ring {
  fill: #ffffff;
  stroke: #94a3b8;
  stroke-width: 3.5;
  transition: stroke 320ms ease;
}
.node-group.is-reached .node-ring { stroke: #0067f0; }

.node-core {
  fill: #94a3b8;
  transition: fill 320ms ease;
}
.node-group.is-reached .node-core { fill: #0067f0; }

.bullet-dot {
  background-color: #cbd5e1;
  transition: background-color 320ms ease, transform 360ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.timeline-row.is-reached .bullet-dot {
  background-color: #0067f0;
  transform: scale(1.1);
}

@media (prefers-reduced-motion: reduce) {
  .timeline-row { opacity: 1 !important; transform: none !important; filter: none !important; transition: none !important; }
  .node-halo { opacity: 1 !important; transform: scale(1) !important; transition: none !important; }
  .node-ring { stroke: #0067f0 !important; transition: none !important; }
  .node-core, .bullet-dot { fill: #0067f0 !important; background-color: #0067f0 !important; transition: none !important; }
}
`;
