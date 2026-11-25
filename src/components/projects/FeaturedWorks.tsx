import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { PROJECTS, CATEGORY_META, type Category, type Project } from "@/data/projects";

interface FeaturedItem {
  num: string;
  slug: string;
  title: string;
  role: string;
  desc: string;
  tags: string[];
  liveUrl?: string;
  image: string;
  alt: string;
}

const FEATURED_ITEMS: FeaturedItem[] = [
  {
    num: "01",
    slug: "northlane-studio",
    title: "Northlane Studio",
    role: "AI E-Commerce Store",
    desc: "Workspace essentials storefront with a built-in AI shopping concierge for instant product recommendations and automated order routing.",
    tags: ["TanStack Start", "React 19", "Groq AI", "Supabase"],
    liveUrl: "https://northlane-studio.vercel.app/",
    image: "/northlane/northlane.png",
    alt: "Northlane Studio workspace essentials storefront",
  },
  {
    num: "02",
    slug: "lumina-dental-studio",
    title: "Lumina Dental Studio",
    role: "Dental Booking Platform",
    desc: "Patient-facing clinic website with 4-step online appointment booking, live slot locking, and a role-based staff management portal.",
    tags: ["Next.js 15", "TypeScript", "Supabase", "Booking Flow"],
    liveUrl: "https://luminadentalcarestudio.vercel.app/",
    image: "/automation/LUMINA WORKFLOW (PORTFOLIO)/LUMINA WEBSITE .png",
    alt: "Lumina Dental Studio homepage with online appointment booking",
  },
  {
    num: "03",
    slug: "solace-point",
    title: "Solace Point",
    role: "Insurance Quote Platform",
    desc: "Modern insurance web app where customers compare coverage, calculate instant quotes online, and connect directly with agents.",
    tags: ["React", "Vite", "PostgreSQL", "Quote Engine"],
    liveUrl: "https://solacepoint.vercel.app/SolacePoint/Home",
    image: "/images/solacepoint/heropage.png",
    alt: "Solace Point insurance platform homepage",
  },
  {
    num: "04",
    slug: "cafe-ops-telegram-automation-suite",
    title: "Café Operations Suite",
    role: "Telegram & AI Automation",
    desc: "Automated Telegram assistant that sends 4x daily ingredient stock digests, reminds staff of shift tasks, and answers store SOP questions.",
    tags: ["n8n", "Telegram Bot", "Groq Llama 3.1", "pgvector RAG"],
    liveUrl: "https://drive.google.com/file/d/1T5IKOOaFuTXqngxqMSXE7ASvuaKj7ll-/view?usp=sharing",
    image: "/automation/cafe bot/39.png",
    alt: "Café Operations Telegram automation workflow diagram",
  },
  {
    num: "05",
    slug: "lumina-clinical-orchestration-rag",
    title: "Lumina Clinical AI",
    role: "Clinical Workflow & RAG",
    desc: "Autonomous 8-workflow clinic engine featuring instant allergy alerts to doctors, 2-way calendar sync, post-op follow-ups, and 24/7 patient Q&A.",
    tags: ["n8n", "Google Gemini", "Slack Alerts", "pgvector RAG"],
    liveUrl: "https://drive.google.com/file/d/1sEEmW5fjaorBb_zEMg2sUu4PP0W1_Jro/view?usp=sharing",
    image: "/automation/LUMINA WORKFLOW (PORTFOLIO)/45.png",
    alt: "Lumina Clinical AI orchestration workflow diagram",
  },
];

const PLAIN_COPY: Record<string, string> = {
  "northlane-studio":
    "An online workspace store with a built-in AI shopping helper that recommends products, sends automatic receipts, and tracks sales.",
  "lumina-dental-studio":
    "A dental clinic website where patients book appointments online in 4 easy steps and staff manage schedules without double-bookings.",
  "lumina-clinical-orchestration-rag":
    "Automated clinic assistant that flags patient allergies to doctors immediately, syncs calendars, and answers patient questions 24/7.",
  "solace-point":
    "An insurance website where customers compare plans, calculate instant quotes online, and connect with agents without paper forms.",
  "enterprise-ai-email-pipeline":
    "Smart email assistant that sorts incoming messages into support, sales leads, or spam and drafts accurate replies from company docs.",
  "cafe-ops-telegram-automation-suite":
    "A Telegram helper for cafés that monitors ingredient stock 4 times a day, reminds staff of tasks, and answers store rulebook questions.",
  alertpoint:
    "Community flood and disaster alert system that monitors water levels and notifies residents early with emergency evacuation maps.",
  "clickup-ai-bug-triage-pipeline":
    "Automated QA helper that reviews incoming bug reports, groups duplicates, and assigns priority tasks to developers in ClickUp.",
  "live-traffic-telegram-notifier":
    "Commuter bot that checks live road conditions along your route and sends instant Telegram traffic updates before you leave.",
  vetflow:
    "Veterinary clinic system for managing pet patient records, vaccination schedules, and appointment check-ins in one place.",
  "property-custodian":
    "School and office inventory tracker for logging equipment loans, returns, and item conditions with clear accountability.",
  "prefect-system":
    "Digital student conduct portal that helps school prefects log incidents, track cases, and notify parents cleanly.",
  petsense:
    "Pet grooming management system using smart tags to track each pet's grooming status from check-in to pickup.",
  "safety-heroes":
    "Interactive safety learning game and guide designed to teach everyday emergency preparedness in an engaging way.",
  "personal-portfolio":
    "Earlier edition of my personal website showcasing my software projects, skills, and freelance engineering background.",
  salbag:
    "Smart anti-theft bag hardware prototype with motion alerts and location tracking to keep personal belongings safe.",
  "confession-wall":
    "Anonymous community message board where users share thoughts freely in a clean, moderated online space.",
  "xoxo-tictactoe":
    "Classic Tic-Tac-Toe web game with clean animations, instant turn feedback, and score tracking.",
};

const CATEGORIES: ("all" | Category)[] = ["all", "web", "ai", "system", "iot"];

function getFirstImage(img: string | string[]): string {
  return Array.isArray(img) ? img[0] || "" : img;
}

function formatDateLabel(dateStr: string): string {
  const parts = dateStr.split(".");
  if (parts.length !== 2) return dateStr;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = parseInt(parts[1], 10);
  return `${months[m - 1] || parts[1]} ${parts[0]}`;
}

export function FeaturedWorks() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState<"all" | Category>("all");
  const [visibleCount, setVisibleCount] = useState(6);

  // Scroll-driven reveal + active zoom choreography matching /tech-reviews
  const [activeProjectIdx, setActiveProjectIdx] = useState<number | null>(null);
  const [visibleProjects, setVisibleProjects] = useState<boolean[]>(
    () => FEATURED_ITEMS.map(() => false)
  );
  const projectCardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const cards = projectCardRefs.current;
    const observers: IntersectionObserver[] = [];

    cards.forEach((card, idx) => {
      if (!card) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleProjects((prev) => {
                if (prev[idx]) return prev;
                const next = [...prev];
                next[idx] = true;
                return next;
              });
              obs.disconnect();
            }
          });
        },
        { threshold: 0.14 }
      );
      obs.observe(card);
      observers.push(obs);
    });

    let ticking = false;
    const handleScrollZoom = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const focalY = window.innerHeight * 0.5;
        let closestIdx: number | null = null;
        let closestDist = Infinity;

        projectCardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          if (rect.bottom < focalY - 140 || rect.top > focalY + 140) return;
          const centerY = rect.top + rect.height / 2;
          const dist = Math.abs(centerY - focalY);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveProjectIdx(closestIdx);
      });
    };

    window.addEventListener("scroll", handleScrollZoom, { passive: true });
    window.addEventListener("resize", handleScrollZoom, { passive: true });
    handleScrollZoom();

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", handleScrollZoom);
      window.removeEventListener("resize", handleScrollZoom);
    };
  }, []);

  const filteredProjects = PROJECTS.filter(
    (p) => selectedCat === "all" || p.category === selectedCat
  );
  const displayedProjects = filteredProjects.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-white text-[#09244b] font-sans antialiased flex flex-col">
      <style>{FEATURED_WORKS_CSS}</style>

      {/* SVG Symbols matching TechReviews */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="bm-full-fw" viewBox="350 150 320 470">
            <defs>
              <linearGradient id="bm-g-fw" x1="380" y1="170" x2="640" y2="600" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#5FBDFF" />
                <stop offset=".35" stopColor="#2A86FF" />
                <stop offset="1" stopColor="#1B55E0" />
              </linearGradient>
              <linearGradient id="bm-f-fw" x1="380" y1="494" x2="470" y2="590" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#D4EEFF" />
                <stop offset="1" stopColor="#8CCBFF" />
              </linearGradient>
            </defs>
            <path
              fill="url(#bm-g-fw)"
              d="M370 175 H434 A36 36 0 0 1 470 211 V345 H520 A122.5 122.5 0 0 1 520 590 H480 Q466 590 456 580 L370 494 Z"
            />
            <path
              fill="url(#bm-f-fw)"
              d="M370 494 H420 Q462 494 462 536 V566 Q462 588 480 590 Q466 590 456 580 Z"
            />
          </symbol>
          <symbol id="bm-white-fw" viewBox="350 150 320 470">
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
          <symbol id="cube-fw" viewBox="0 0 100 110">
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
          <Link to="/tech-reviews" className="flex items-center gap-2.5 shrink-0" aria-label="Bryant Melliza — home">
            <svg className="h-8 w-auto aspect-[320/470] shrink-0" viewBox="0 0 320 470" aria-hidden="true">
              <use href="#bm-full-fw" width="320" height="470" />
            </svg>
            <span className="text-sm font-bold tracking-tight uppercase text-slate-900">Bryant Melliza</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Main">
            <Link className="hover:text-blue-600 transition" to="/tech-reviews">Home</Link>
            <Link className="text-blue-600 font-semibold transition" to="/featured-works" aria-current="page">Projects</Link>
            <Link className="hover:text-blue-600 transition" to="/experience">Experiences</Link>
            <Link className="hover:text-blue-600 transition" to="/certificates">Awards</Link>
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
              className="inline-flex items-center gap-1.5 bg-black text-white text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full hover:bg-neutral-800 transition shadow-sm font-medium"
            >
              Let&apos;s Talk <span className="material-symbols-outlined text-[14px]">north_east</span>
            </a>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden max-w-6xl mx-auto mt-2 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-lg flex flex-col gap-1 text-sm font-medium text-slate-700">
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/tech-reviews" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link className="px-3 py-2 rounded-xl bg-blue-50 text-blue-600 font-semibold transition" to="/featured-works" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/experience" onClick={() => setMobileMenuOpen(false)}>Experiences</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/certificates" onClick={() => setMobileMenuOpen(false)}>Awards</Link>
          </div>
        )}
      </header>

      {/* Hero Section (Matching /tech-reviews Midnight Atmosphere + Particles) */}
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
        <div className="hero-copy pt-14 sm:pt-20">
          <h1 className="fade-in delay1">
            <span>Real systems.</span>
            <br />
            <span className="text-[#d6eaff]">Real results.</span>
          </h1>
          <p className="sub fade-in delay2">
            AI agents, web apps, and automations, shipped and working for real businesses.
          </p>
          <div className="hero-actions fade-in delay3">
            <a className="hero-action-primary" href="#featured">
              Featured Work <span aria-hidden="true">↓</span>
            </a>
            <a className="hero-action-secondary" href="#all">
              All Projects <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Work — Exact Native /tech-reviews Alternating Editorial Showcase */}
      <section className="fw-section" id="featured" aria-labelledby="fw-featured-title">
        <div className="section-head mb-10 sm:mb-14">
          <h2 id="fw-featured-title">Featured Work</h2>
          <p>
            Production web platforms, AI agents, and automation systems built for real businesses.
          </p>
        </div>

        <div
          className="flex flex-col gap-10 sm:gap-12"
          style={{ width: "min(1360px, calc(100% - 48px))", margin: "0 auto" }}
        >
          {FEATURED_ITEMS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const isVisible = visibleProjects[idx];
            const isZoomed = activeProjectIdx === idx;
            return (
              <article
                key={project.slug}
                ref={(el) => {
                  projectCardRefs.current[idx] = el;
                }}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-7 lg:p-9 rounded-3xl border bg-white/95 backdrop-blur-sm transition-all duration-700 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${
                  isZoomed
                    ? "border-blue-300/80 shadow-[0_24px_60px_-16px_rgba(0,103,240,0.18)]"
                    : "border-slate-200/80 shadow-[0_12px_36px_-16px_rgba(9,36,75,0.08),0_2px_8px_rgba(15,23,42,0.03)]"
                }`}
              >
                {/* Concentric Editorial Preview Frame (scroll-zoomed) */}
                <div className={`lg:col-span-7 order-1 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/80 p-2 sm:p-2.5 shadow-sm">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200/70 bg-slate-100">
                      <img
                        src={project.image}
                        alt={project.alt}
                        width={1920}
                        height={1080}
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className={`w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isZoomed ? "scale-[1.06]" : "scale-100"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Direct Project Summary Column */}
                <div
                  className={`lg:col-span-5 order-2 flex flex-col justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0067f0] text-xs font-bold border border-blue-200/60">
                      {project.num}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#09244b] tracking-tight mb-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-5">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200/80 text-slate-700 text-[11.5px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 flex-wrap">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#09244b] text-white text-xs font-bold hover:bg-[#0067f0] transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                      >
                        <span>View Live Project</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    <Link
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-slate-200 text-[#09244b] text-xs font-semibold hover:border-blue-300 hover:text-[#0067f0] transition-all duration-200"
                    >
                      <span>Case Study</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* All Projects Archive (Matches /tech-reviews Pills & Clean Cards) */}
      <section id="all" className="fwp-band">
        <div className="fwp-wrap">
          <div className="section-head mb-10 sm:mb-12" style={{ width: "100%" }}>
            <h2>All Projects</h2>
            <p>
              Filter by category to explore every web app, AI workflow, system, and hardware build.
            </p>
          </div>

          {/* Category Filter Pills matching Tools & Technologies */}
          <div className="mb-10 flex items-center justify-center flex-wrap gap-2 sm:gap-2.5">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const label = cat === "all" ? "All Projects" : CATEGORY_META[cat].label;
              const isSelected = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCat(cat);
                    setVisibleCount(6);
                  }}
                  className={`category-pill inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border cursor-pointer shadow-sm transition-all ${
                    isSelected
                      ? "bg-[#0f172a] text-white border-[#0f172a] shadow-md"
                      : "border-[#e2e8f0] bg-white text-[#475569] hover:bg-[#f8fafc]"
                  }`}
                >
                  <span>{label}</span>
                  <span className={`text-[11px] ${isSelected ? "text-slate-300" : "text-slate-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="fwp-pgrid">
            {displayedProjects.map((project: Project) => {
              const imgSrc = getFirstImage(project.image);
              const cardSummary = PLAIN_COPY[project.slug] || project.summary;
              const shortCardTitle = project.name.split(" — ")[0];
              return (
                <article key={project.slug} className="fwp-pc">
                  <div className="fwp-pv-img">
                    {imgSrc ? (
                      <img src={imgSrc} alt={shortCardTitle} loading="lazy" />
                    ) : (
                      <div className="fwp-ph">{shortCardTitle}</div>
                    )}
                  </div>
                  <div className="fwp-pb">
                    <div className="fwp-meta">
                      <span className="fwp-cat">{CATEGORY_META[project.category].label}</span>
                      <span className="fwp-dt">{formatDateLabel(project.date)}</span>
                    </div>
                    <h3 className="line-clamp-1">{shortCardTitle}</h3>
                    <p className="line-clamp-2">{cardSummary}</p>
                    <div className="fwp-card-foot">
                      <div className="fwp-card-tags">
                        {project.stack.slice(0, 2).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <Link
                        className="fwp-go"
                        to="/projects/$slug"
                        params={{ slug: project.slug }}
                      >
                        <span>View</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProjects.length > 6 && (
            <div className="fwp-more">
              <span>
                Showing {displayedProjects.length} of {filteredProjects.length}
              </span>
              <button
                type="button"
                className="fwp-fm"
                onClick={() => {
                  if (visibleCount < filteredProjects.length) {
                    setVisibleCount((prev) => Math.min(prev + 3, filteredProjects.length));
                  } else {
                    setVisibleCount(6);
                    document.getElementById("all")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {visibleCount < filteredProjects.length ? "Show more" : "Show less"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer matching /tech-reviews */}
      <footer className="site-footer" id="contact">
        <section className="footer-cta-card" aria-labelledby="fw-cta-title">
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
            <use href="#cube-fw" />
          </svg>
          <svg className="cta-cube c2" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-fw" />
          </svg>
          <svg className="cta-cube c3" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-fw" />
          </svg>
          <svg className="cta-cube c4" viewBox="0 0 100 110" aria-hidden="true">
            <use href="#cube-fw" />
          </svg>
          <div className="footer-cta">
            <h2 id="fw-cta-title">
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
              <Link className="footer-brand" to="/tech-reviews" aria-label="Bryant Melliza — home">
                <svg className="brand-logo" viewBox="0 0 320 470" aria-hidden="true">
                  <use href="#bm-white-fw" width="320" height="470" />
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
              <Link to="/tech-reviews">Home</Link>
              <Link to="/featured-works">Projects</Link>
              <Link to="/tech-reviews" hash="problems">Problems I Solve</Link>
              <Link to="/tech-reviews" hash="services">How I Work</Link>
            </div>

            <div className="footer-column">
              <h3>Discover</h3>
              <Link to="/tech-reviews" hash="stack">Technologies</Link>
              <Link to="/tech-reviews" hash="reviews">Testimonials</Link>
              <Link to="/experience">Experiences</Link>
              <Link to="/certificates">Awards</Link>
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

const FEATURED_WORKS_CSS = `
.fwp-wrap { width: min(1360px, calc(100% - 48px)); margin: 0 auto; }
.fwp-band { padding: 84px 0 96px; background: #f8faff; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }

.fwp-pgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.fwp-pc { display: flex; flex-direction: column; padding: 10px; border-radius: 22px; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px rgba(15,23,42,0.04), 0 10px 28px -12px rgba(15,23,42,0.08); transition: transform .3s ease, border-color .25s ease, box-shadow .25s ease; }
.fwp-pc:hover { transform: translateY(-4px); border-color: #bfdbfe; box-shadow: 0 18px 40px -16px rgba(0,103,240,0.16); }
.fwp-pv-img { aspect-ratio: 16/10; border-radius: 12px; overflow: hidden; border: 1px solid #edf2f7; background: #f8fafc; }
.fwp-pv-img img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .4s cubic-bezier(0.22, 1, 0.36, 1); }
.fwp-pc:hover .fwp-pv-img img { transform: scale(1.03); }
.fwp-ph { width: 100%; height: 100%; display: grid; place-items: center; font-size: 13px; font-weight: 600; color: #64748b; background: #f1f5f9; }

.fwp-pb { display: flex; flex-direction: column; flex: 1; padding: 16px 10px 8px; }
.fwp-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.fwp-cat { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #0067f0; }
.fwp-dt { font-size: 11.5px; color: #94a3b8; font-weight: 500; }
.fwp-pb h3 { margin: 0 0 6px; font-size: 17px; line-height: 1.3; letter-spacing: -0.02em; font-weight: 700; color: #09244b; }
.fwp-pb > p { margin: 0 0 16px; color: #64748b; font-size: 13.5px; line-height: 1.55; }
.fwp-card-foot { margin-top: auto; padding-top: 12px; border-top: 1px solid #f1f5f9; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.fwp-card-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.fwp-card-tags span { padding: 3px 9px; border-radius: 6px; background: #f8fafc; border: 1px solid #e2e8f0; color: #475569; font-size: 11px; font-weight: 500; }
.fwp-go { display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 650; color: #0067f0; white-space: nowrap; transition: transform .2s ease; }
.fwp-pc:hover .fwp-go { transform: translateX(2px); }

.fwp-more { display: flex; flex-direction: column; align-items: center; gap: 14px; margin-top: 44px; }
.fwp-more span { font-size: 13px; color: #64748b; }
.fwp-fm { cursor: pointer; display: inline-flex; align-items: center; min-height: 46px; padding: 0 28px; border-radius: 999px; background: #fff; border: 1px solid #cfe0f6; color: #09244b; font-size: 13px; font-weight: 650; transition: all .25s; }
.fwp-fm:hover { background: #0067f0; border-color: #0067f0; color: #fff; transform: translateY(-2px); }

@media (max-width: 960px) {
  .fwp-pgrid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .fwp-pgrid { grid-template-columns: 1fr; }
}
`;
