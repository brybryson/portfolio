import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { PROJECTS, CATEGORY_META, type Category, type Project } from "@/data/projects";

interface FeaturedSlide {
  slug: string;
  shortTitle: string;
  headline: string;
  categoryLabel: string;
  year: string;
  kpiPrimary: { value: string; label: string };
  kpiSecondary: string;
  image: string;
  problem: string;
  solution: string;
  outcome: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const FEATURED_SLIDES: FeaturedSlide[] = [
  {
    slug: "northlane-studio",
    shortTitle: "Northlane Studio",
    headline: "Northlane Studio: storefront with an AI shopping assistant",
    categoryLabel: "AI E-Commerce",
    year: "2026",
    kpiPrimary: { value: "< 800 ms", label: "AI response" },
    kpiSecondary: "Automated order pipeline",
    image: "/northlane/northlane.png",
    problem:
      "Traditional online stores lose shoppers to rigid search filters and slow pages, while owners spend hours manually handling orders and support.",
    solution:
      "Built a fast online store with a sub-second AI shopping assistant, automated order receipts, and a live business dashboard for revenue and stock.",
    outcome:
      "Instant AI product recommendations, 100% automated order receipts, and one-click bundle additions.",
    tags: ["TanStack Start", "React 19", "TypeScript", "Supabase", "Groq AI"],
    liveUrl: "https://northlane-studio.vercel.app/",
    githubUrl: "https://github.com/brybryson/northlane-workspace",
  },
  {
    slug: "lumina-dental-studio",
    shortTitle: "Lumina Dental Studio",
    headline: "Lumina Dental Studio: online booking & clinic staff portal",
    categoryLabel: "Web Applications",
    year: "2026",
    kpiPrimary: { value: "-80%", label: "intake time" },
    kpiSecondary: "Zero double-bookings",
    image: "/automation/LUMINA WORKFLOW (PORTFOLIO)/LUMINA WEBSITE .png",
    problem:
      "Dental clinics lose patients to phone-only booking and waiting-room paperwork, with no live schedule sync between visitors and staff.",
    solution:
      "Built a 4-step mobile booking flow that locks time slots in real time, paired with a private staff portal to manage patient check-ins and alerts.",
    outcome:
      "Cut front-desk paperwork time by ~80%, eliminated double-bookings, and verified every booking flow with automated tests.",
    tags: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Playwright E2E"],
    liveUrl: "https://luminadentalcarestudio.vercel.app/",
  },
  {
    slug: "solace-point",
    shortTitle: "Solace Point",
    headline: "Solace Point: instant insurance quotes & client portal",
    categoryLabel: "Web Applications",
    year: "2026",
    kpiPrimary: { value: "Real-Time", label: "auto quotes" },
    kpiSecondary: "OneNetworx deployment",
    image: "/images/solacepoint/heropage.png",
    problem:
      "Offline insurance processes slowed down lead capture and forced prospective clients through tedious paper quote requests.",
    solution:
      "Created an online insurance portal where visitors explore plans, get instant automated quotes, and register directly with agents.",
    outcome:
      "Replaced manual quote paperwork with instant online estimates and faster client onboarding for OneNetworx Marketing.",
    tags: ["React", "Vite", "Tailwind CSS", "PostgreSQL", "Supabase"],
    liveUrl: "https://solacepoint.vercel.app/SolacePoint/Home",
  },
  {
    slug: "cafe-ops-telegram-automation-suite",
    shortTitle: "Café Operations AI & Telegram",
    headline: "Café Operations: Telegram alerts & staff AI assistant",
    categoryLabel: "AI & Automation",
    year: "2026",
    kpiPrimary: { value: "< 2s", label: "staff answers" },
    kpiSecondary: "4x daily stock checks",
    image: "/automation/cafe bot/39.png",
    problem:
      "Café teams dealt with unexpected ingredient stockouts, missed shift reminders, cluttered group chats, and repetitive staff procedure questions.",
    solution:
      "Built an automated Telegram assistant that sends 4x daily stock alerts, answers staff SOP questions from Google Drive manuals, and sends private error alerts.",
    outcome:
      "Prevented stockouts with scheduled alerts, gave staff instant answers in under 2 seconds, and kept technical logs out of team chats.",
    tags: ["n8n", "Telegram Bot API", "Groq Llama 3.1", "Supabase pgvector", "Gemini Embeddings"],
    liveUrl: "https://drive.google.com/file/d/1T5IKOOaFuTXqngxqMSXE7ASvuaKj7ll-/view?usp=sharing",
  },
  {
    slug: "lumina-clinical-orchestration-rag",
    shortTitle: "Lumina Clinical RAG Engine",
    headline: "Lumina Clinical AI: patient follow-ups & allergy alerts",
    categoryLabel: "AI & Automation",
    year: "2026",
    kpiPrimary: { value: "< 3s", label: "allergy triage" },
    kpiSecondary: "8 automated workflows",
    image: "/automation/LUMINA WORKFLOW (PORTFOLIO)/45.png",
    problem:
      "Clinics risk missing critical patient allergies hidden in paper forms, losing leads who drop off mid-booking, and fielding endless FAQ calls.",
    solution:
      "Connected 8 automated workflows: instant Slack allergy alerts for doctors, 2-way Google Calendar sync, post-visit care emails, and a 24/7 AI dental assistant.",
    outcome:
      "Alerted surgical teams to allergies in under 3 seconds, reduced repetitive front-desk phone calls by ~70%, and prevented silent system errors.",
    tags: ["n8n", "Google Gemini", "Supabase pgvector", "Slack Block Kit", "Google Workspace"],
    liveUrl: "https://drive.google.com/file/d/1sEEmW5fjaorBb_zEMg2sUu4PP0W1_Jro/view?usp=sharing",
  },
];

const PLAIN_COPY: Record<string, { summary: string; highlight: string }> = {
  "northlane-studio": {
    summary:
      "An online workspace store with a built-in AI shopping helper that recommends products, sends automatic receipts, and tracks sales.",
    highlight: "AI answers shoppers in under 1 second",
  },
  "lumina-dental-studio": {
    summary:
      "A dental clinic website where patients book appointments online in 4 easy steps and staff manage schedules without double-bookings.",
    highlight: "80% less front-desk intake paperwork",
  },
  "lumina-clinical-orchestration-rag": {
    summary:
      "Automated clinic assistant that flags patient allergies to doctors immediately, syncs calendars, and answers patient questions 24/7.",
    highlight: "Critical allergy alerts sent in under 3 seconds",
  },
  "solace-point": {
    summary:
      "An insurance website where customers compare plans, calculate instant quotes online, and connect with agents without paper forms.",
    highlight: "Instant online quotes replacing paperwork",
  },
  "enterprise-ai-email-pipeline": {
    summary:
      "Smart email assistant that sorts incoming messages into support, sales leads, or spam and drafts accurate replies from company docs.",
    highlight: "Drafts accurate email replies in under 30 seconds",
  },
  "cafe-ops-telegram-automation-suite": {
    summary:
      "A Telegram helper for cafés that monitors ingredient stock 4 times a day, reminds staff of tasks, and answers store rulebook questions.",
    highlight: "4x daily stock checks & instant staff answers",
  },
  alertpoint: {
    summary:
      "Community flood and disaster alert system that monitors water levels and notifies residents early with emergency evacuation maps.",
    highlight: "Real-time flood monitoring & community alerts",
  },
  "clickup-ai-bug-triage-pipeline": {
    summary:
      "Automated QA helper that reviews incoming bug reports, groups duplicates, and assigns priority tasks to developers in ClickUp.",
    highlight: "Zero manual sorting for incoming bug reports",
  },
  "live-traffic-telegram-notifier": {
    summary:
      "Commuter bot that checks live road conditions along your route and sends instant Telegram traffic updates before you leave.",
    highlight: "Live route alerts straight to Telegram",
  },
  vetflow: {
    summary:
      "Veterinary clinic system for managing pet patient records, vaccination schedules, and appointment check-ins in one place.",
    highlight: "All-in-one pet health & clinic scheduling",
  },
  "property-custodian": {
    summary:
      "School and office inventory tracker for logging equipment loans, returns, and item conditions with clear accountability.",
    highlight: "Tracks borrowed equipment & asset history",
  },
  "prefect-system": {
    summary:
      "Digital student conduct portal that helps school prefects log incidents, track cases, and notify parents cleanly.",
    highlight: "Streamlined student case & conduct tracking",
  },
  petsense: {
    summary:
      "Pet grooming management system using smart tags to track each pet's grooming status from check-in to pickup.",
    highlight: "Live grooming status tracking with smart tags",
  },
  "safety-heroes": {
    summary:
      "Interactive safety learning game and guide designed to teach everyday emergency preparedness in an engaging way.",
    highlight: "Interactive disaster & safety education",
  },
  "personal-portfolio": {
    summary:
      "Earlier edition of my personal website showcasing my software projects, skills, and freelance engineering background.",
    highlight: "Custom responsive portfolio showcase",
  },
  salbag: {
    summary:
      "Smart anti-theft bag hardware prototype with motion alerts and location tracking to keep personal belongings safe.",
    highlight: "Anti-theft hardware sensor & alert prototype",
  },
  "confession-wall": {
    summary:
      "Anonymous community message board where users share thoughts freely in a clean, moderated online space.",
    highlight: "Real-time anonymous community feed",
  },
  "xoxo-tictactoe": {
    summary:
      "Classic Tic-Tac-Toe web game with clean animations, instant turn feedback, and score tracking.",
    highlight: "Fast, responsive browser mini-game",
  },
};

const TINT_MAP: Record<Category, { tint: string; acc: string }> = {
  web: { tint: "#EDF5FF", acc: "#0067f0" },
  ai: { tint: "#F1EDFF", acc: "#7B5CE6" },
  system: { tint: "#EAF8F1", acc: "#2FB67C" },
  iot: { tint: "#FFF1E8", acc: "#E8833A" },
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
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isSliderInView, setIsSliderInView] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedCat, setSelectedCat] = useState<"all" | Category>("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const currentSlide = FEATURED_SLIDES[activeIdx];

  // Auto-advance every 7s without blinking
  useEffect(() => {
    if (isPaused || !isSliderInView) return;
    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % FEATURED_SLIDES.length);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [activeIdx, isPaused, isSliderInView]);

  // Pause auto-advance when slider is off-screen
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setIsSliderInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const filteredProjects = PROJECTS.filter(
    (p) => selectedCat === "all" || p.category === selectedCat
  );
  const displayedProjects = filteredProjects.slice(0, visibleCount);

  return (
    <div className="fwp-page min-h-screen bg-white text-[#09244b] font-sans antialiased flex flex-col">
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

      {/* Top Floating Navbar (Cohesive with /tech-reviews) */}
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

      {/* Hero Section (Midnight Signature Atmosphere) */}
      <section className="fwp-hero" id="top">
        <div className="fwp-atm" aria-hidden="true">
          <div className="fwp-stars" />
          <i className="fwp-beam" style={{ left: "17%" }} />
          <i className="fwp-beam" style={{ left: "43%" }} />
          <i className="fwp-beam" style={{ left: "68%" }} />
          <i className="fwp-beam" style={{ left: "84%" }} />
        </div>
        <div className="fwp-wrap">
          <h1 className="fwp-rise">
            Real systems.
            <br />
            <span className="text-[#d6eaff]">Real results.</span>
          </h1>
          <p className="fwp-sub fwp-rise d2">
            AI agents, web apps, and automations, shipped and working for real businesses.
          </p>
          <div className="fwp-acts fwp-rise d3">
            <a className="fwp-hp" href="#all">
              Browse projects <span aria-hidden="true">↓</span>
            </a>
            <a className="fwp-hs" href="#contact">
              Let&apos;s Talk <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured 5-Project Showcase Slider (Smooth Cross-Fade, Zero Blink) */}
      <section id="featured" className="fwp-lift">
        <div
          ref={sliderRef}
          className="fwp-wrap"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div className="fwp-fgrid">
            {/* Big Featured Card with Layered Smooth Image Cross-Fade */}
            <div className="fwp-big">
              {FEATURED_SLIDES.map((slide, idx) => (
                <img
                  key={slide.slug}
                  src={slide.image}
                  alt={slide.shortTitle}
                  className={`fwp-big-img ${idx === activeIdx ? "is-active" : ""}`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              ))}
              <div className="fwp-bt">
                <div key={currentSlide.slug} className="fwp-smooth-in">
                  <span className="fwp-chip">
                    {currentSlide.categoryLabel}
                  </span>
                  <h3>{currentSlide.headline}</h3>
                  <div className="fwp-m">
                    <span>{currentSlide.year}</span>
                    <span className="fwp-dot" />
                    <span>
                      <b>{currentSlide.kpiPrimary.value}</b> {currentSlide.kpiPrimary.label}
                    </span>
                    <span className="fwp-dot" />
                    <span>{currentSlide.kpiSecondary}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar: More Builds */}
            <aside className="fwp-side">
              <h2>Featured builds</h2>
              <div className="fwp-list">
                {FEATURED_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={slide.slug}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`fwp-li w-full text-left cursor-pointer border-0 bg-transparent ${
                        isActive ? "is-current" : ""
                      }`}
                    >
                      <div className="fwp-th">
                        <img src={slide.image} alt={slide.shortTitle} loading="lazy" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <b className="truncate">{slide.shortTitle}</b>
                        <small className="truncate">
                          {slide.categoryLabel} · {slide.kpiPrimary.value} {slide.kpiPrimary.label}
                        </small>
                      </div>
                      <span className="fwp-ar" aria-hidden="true">↗</span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>

          {/* Controls */}
          <div className="fwp-ctrl">
            <span className="fwp-cnt">
              {String(activeIdx + 1).padStart(2, "0")} / {String(FEATURED_SLIDES.length).padStart(2, "0")}
            </span>
            <div className={`fwp-prog ${isPaused ? "paused" : ""}`} aria-label="Choose featured project">
              {FEATURED_SLIDES.map((slide, idx) => (
                <button
                  key={slide.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={idx === activeIdx ? "on" : ""}
                  aria-label={`Show featured project ${idx + 1}: ${slide.shortTitle}`}
                >
                  <span key={`${idx}-${activeIdx === idx ? "active" : "idle"}`} />
                </button>
              ))}
            </div>
            <div className="fwp-arrows">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) => (prev - 1 + FEATURED_SLIDES.length) % FEATURED_SLIDES.length)
                }
                aria-label="Previous featured project"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % FEATURED_SLIDES.length)}
                aria-label="Next featured project"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Case Study Panel (Smooth non-blinking update) */}
          <div className="fwp-cs">
            <div key={currentSlide.slug} className="fwp-smooth-in">
              <div className="fwp-rowh">
                <h2>
                  Case study: <span className="text-[#0067f0]">{currentSlide.shortTitle}</span>
                </h2>
                <div className="fwp-btns">
                  {currentSlide.liveUrl && (
                    <a
                      className="fwp-btn fwp-b1"
                      href={currentSlide.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live project ↗
                    </a>
                  )}
                  <Link
                    className="fwp-btn fwp-b2"
                    to="/projects/$slug"
                    params={{ slug: currentSlide.slug }}
                  >
                    Full case study
                  </Link>
                  {currentSlide.githubUrl && (
                    <a
                      className="fwp-btn fwp-b2"
                      href={currentSlide.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
              <div className="fwp-psoc">
                <div>
                  <span className="fwp-n">01</span>
                  <h4>Problem</h4>
                  <p>{currentSlide.problem}</p>
                </div>
                <div>
                  <span className="fwp-n">02</span>
                  <h4>Solution</h4>
                  <p>{currentSlide.solution}</p>
                </div>
                <div>
                  <span className="fwp-n">03</span>
                  <h4>Outcome</h4>
                  <p>{currentSlide.outcome}</p>
                </div>
              </div>
              <div className="fwp-tags fwp-cstags">
                {currentSlide.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Projects Filterable Bento Grid (Powered by real PROJECTS data) */}
      <section id="all" className="fwp-band">
        <div className="fwp-wrap">
          <div className="fwp-sh">
            <h2>Latest projects</h2>
            <p>
              Web apps, automations, systems, and hardware work, newest first. Filter by category to find what fits.
            </p>
          </div>

          <div className="fwp-pills" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              const label = cat === "all" ? "All projects" : CATEGORY_META[cat].label;
              const isSelected = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedCat(cat);
                    setVisibleCount(6);
                  }}
                  className={`fwp-pill ${isSelected ? "on" : ""}`}
                >
                  {label} <i>{count}</i>
                </button>
              );
            })}
          </div>

          <div className="fwp-pgrid">
            {displayedProjects.map((project: Project, i: number) => {
              const colors = TINT_MAP[project.category] || TINT_MAP.web;
              const imgSrc = getFirstImage(project.image);
              const plain = PLAIN_COPY[project.slug];
              const cardSummary = plain ? plain.summary : project.summary;
              const highlight = plain
                ? plain.highlight
                : project.metrics && project.metrics[0]
                  ? `${project.metrics[0].label}: ${project.metrics[0].value}`
                  : project.role || CATEGORY_META[project.category].label;
              return (
                <article
                  key={project.slug}
                  className="fwp-pc"
                  style={
                    {
                      "--tint": colors.tint,
                      "--acc": colors.acc,
                    } as React.CSSProperties
                  }
                >
                  <div className="fwp-pv">
                    <div className="fwp-pv-img">
                      {imgSrc ? (
                        <img src={imgSrc} alt={project.name} loading="lazy" />
                      ) : (
                        <div className="fwp-ph">
                          {project.name}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="fwp-pb">
                    <div className="fwp-meta">
                      <span className="fwp-n">{String(i + 1).padStart(2, "0")}</span>
                      <span className="fwp-cat">{CATEGORY_META[project.category].label}</span>
                      <span className="fwp-dt">{formatDateLabel(project.date)}</span>
                    </div>
                    <h3 className="line-clamp-2">{project.name}</h3>
                    <p className="line-clamp-3">{cardSummary}</p>
                    <div className="fwp-sol">
                      <small>Highlight</small>
                      <p>{highlight}</p>
                    </div>
                    <div className="fwp-tags">
                      {project.stack.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <Link
                      className="fwp-go"
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                    >
                      <span>View project</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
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
.fwp-page { --ink: #09244b; --mute: #55607a; --line: #dce4f2; --blue: #0067f0; --soft: #f4f7fe; }
.fwp-wrap { width: min(1360px, calc(100% - 48px)); margin: 0 auto; }

.fwp-hero { position: relative; isolation: isolate; overflow: hidden; text-align: center; color: #fff; padding: 148px 0 182px; }
.fwp-atm { position: absolute; inset: 0; z-index: -1; overflow: hidden; background: radial-gradient(76% 40% at 50% 64%, #0075fffa, #0067f0d4 28%, #004cb94d 61%, #0000 78%), radial-gradient(42% 25% at 49% 18%, #1b70ff6b, #0000 75%), radial-gradient(70% 45% at 50% -10%, #102e62, #071831 58%, #06152e); }
.fwp-atm::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #0000, #2286ff21 31%, #0000 37%, #2c90ff2e 51%, #0000 56%, #1571ff1f 72%, #0000 78%); }
.fwp-atm::after { content: ""; position: absolute; inset: 0; background: linear-gradient(#0000 47%, #cee5ff8c 73%, #fff); }
.fwp-stars { position: absolute; inset: 0; opacity: .75; background-image: radial-gradient(1px 1px at 9% 19%, #d9edff 98%, #0000), radial-gradient(1px 1px at 24% 14%, #b8dcff 98%, #0000), radial-gradient(1px 1px at 48% 16%, #c7e5ff 98%, #0000), radial-gradient(1px 1px at 69% 17%, #d9edff 98%, #0000), radial-gradient(1px 1px at 91% 20%, #c8e4ff 98%, #0000), radial-gradient(1px 1px at 13% 45%, #fff 98%, #0000), radial-gradient(1px 1px at 88% 48%, #d8edff 98%, #0000), radial-gradient(1px 1px at 35% 33%, #fff 98%, #0000); }
.fwp-beam { position: absolute; top: 0; width: 2px; height: 100%; opacity: .35; filter: blur(2px); background: linear-gradient(#0000, #4ca6ffa6, #0000); }
.fwp-rise { animation: fwRise .8s cubic-bezier(.2,.7,.2,1) both; }
.fwp-rise.d2 { animation-delay: .1s; }
.fwp-rise.d3 { animation-delay: .2s; }
@keyframes fwRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

.fwp-hero h1 { margin: 0; font-size: clamp(44px, 6vw, 76px); line-height: 1.03; letter-spacing: -0.055em; font-weight: 590; text-wrap: balance; }
.fwp-sub { max-width: 540px; margin: 18px auto 0; color: #ebf4ffd6; font-size: clamp(15px, 1.5vw, 18px); line-height: 1.65; }
.fwp-acts { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
.fwp-hp, .fwp-hs { display: inline-flex; align-items: center; gap: 9px; min-height: 46px; padding: 0 24px; border-radius: 999px; font-size: 13px; font-weight: 680; transition: transform .25s, box-shadow .25s, background .25s; }
.fwp-hp { background: #fff; color: var(--ink); box-shadow: 0 8px 24px #00184833; }
.fwp-hs { background: #ffffff14; border: 1px solid #deefff7a; backdrop-filter: blur(8px); color: #fff; }
.fwp-hp:hover, .fwp-hs:hover { transform: translateY(-2px); }
.fwp-hs:hover { background: #ffffff29; }

/* Smooth non-blinking content transition */
.fwp-smooth-in { animation: fwSmoothIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes fwSmoothIn {
  from { opacity: 0.45; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

.fwp-lift { position: relative; z-index: 3; margin-top: -104px; }
.fwp-fgrid { display: grid; grid-template-columns: 1.55fr 1fr; gap: 28px; }
.fwp-big { position: relative; display: flex; flex-direction: column; justify-content: flex-end; min-height: 460px; border-radius: 28px; overflow: hidden; color: #fff; background: #071831; box-shadow: 0 26px 54px -28px #09244b73; }
.fwp-big-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; opacity: 0; transform: scale(1.03); transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); pointer-events: none; }
.fwp-big-img.is-active { opacity: 1; transform: scale(1); }
.fwp-bt { position: relative; z-index: 2; padding: 48px 26px 22px; background: linear-gradient(to bottom, rgba(6,21,46,0) 0%, rgba(6,21,46,0.75) 45%, rgba(6,21,46,0.94) 100%); }
.fwp-chip { display: inline-flex; align-items: center; background: #ffffffeb; color: var(--ink); border-radius: 999px; padding: 4px 12px; font-size: 11px; font-weight: 600; }
.fwp-big h3 { margin: 8px 0 6px; font-size: clamp(18px, 1.9vw, 24px); line-height: 1.18; letter-spacing: -0.025em; font-weight: 600; max-width: 32ch; }
.fwp-m { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; font-size: 12px; color: #ebf4ffd6; }
.fwp-m b { color: #fff; }
.fwp-dot { width: 3px; height: 3px; border-radius: 50%; background: currentColor; opacity: 0.6; }

.fwp-side { background: #fff; border: 1px solid var(--line); border-radius: 28px; padding: 22px 22px 14px; box-shadow: 0 26px 54px -30px #09244b59; display: flex; flex-direction: column; }
.fwp-side h2 { margin: 0 0 10px; font-size: 22px; letter-spacing: -0.03em; font-weight: 650; }
.fwp-list { display: flex; flex-direction: column; gap: 4px; }
.fwp-li { display: flex; gap: 12px; align-items: center; padding: 10px 10px; margin: 0 -10px; border-radius: 16px; transition: background .2s, border-color .2s; border: 1px solid transparent; }
.fwp-li:hover, .fwp-li.is-current { background: var(--soft); border-color: #dbeafe; }
.fwp-li .fwp-th { flex: 0 0 60px; height: 48px; border-radius: 12px; overflow: hidden; border: 1px solid var(--line); background: #f8fafc; }
.fwp-li .fwp-th img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.fwp-li b { display: block; font-size: 14px; line-height: 1.3; font-weight: 650; color: var(--ink); }
.fwp-li small { display: block; margin-top: 3px; font-size: 12px; color: var(--mute); }
.fwp-li .fwp-ar { margin-left: auto; color: var(--blue); font-weight: 700; opacity: 0; transition: opacity .2s; }
.fwp-li:hover .fwp-ar, .fwp-li.is-current .fwp-ar { opacity: 1; }

.fwp-ctrl { display: flex; align-items: center; gap: 28px; margin-top: 28px; }
.fwp-cnt { font-size: 13px; font-weight: 600; color: #8999af; font-variant-numeric: tabular-nums; min-width: 60px; }
.fwp-prog { display: flex; gap: 10px; flex: 1; max-width: 440px; }
.fwp-prog button { flex: 1; height: 22px; display: flex; align-items: center; background: none; border: 0; padding: 0; cursor: pointer; }
.fwp-prog span { position: relative; display: block; width: 100%; height: 4px; border-radius: 99px; background: #d9e6f7; overflow: hidden; }
.fwp-prog span::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #087cff, #2f9bff); transform: scaleX(0); transform-origin: left; }
.fwp-prog button.on span::after { animation: fwPfill 7s linear forwards; }
.fwp-prog.paused button.on span::after { animation-play-state: paused; }
@keyframes fwPfill { to { transform: scaleX(1); } }

.fwp-arrows { margin-left: auto; display: flex; gap: 10px; }
.fwp-arrows button { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 1px solid #d8e6f7; background: #fff; color: var(--ink); cursor: pointer; box-shadow: 0 6px 16px -8px #092b5740; transition: background .25s, color .25s, border-color .25s, transform .25s; }
.fwp-arrows button:hover { background: #087cff; border-color: #087cff; color: #fff; transform: translateY(-1px); }

.fwp-cs { margin-top: 32px; padding: 30px; border-radius: 30px; background: var(--soft); border: 1px solid var(--line); }
.fwp-rowh { display: flex; justify-content: space-between; align-items: center; gap: 18px; flex-wrap: wrap; margin-bottom: 22px; }
.fwp-rowh h2 { margin: 0; font-size: clamp(22px, 2.4vw, 30px); letter-spacing: -0.035em; font-weight: 650; }
.fwp-btns { display: flex; gap: 10px; flex-wrap: wrap; }
.fwp-btn { display: inline-flex; align-items: center; gap: 8px; border-radius: 999px; padding: 11px 20px; font-size: 13px; font-weight: 650; transition: transform .2s, background .2s; }
.fwp-btn:hover { transform: translateY(-2px); }
.fwp-b1 { background: var(--ink); color: #fff; box-shadow: 0 8px 20px -10px #09244b99; }
.fwp-b1:hover { background: var(--blue); }
.fwp-b2 { background: #fff; border: 1px solid #cfe0f6; color: var(--ink); }
.fwp-psoc { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.fwp-psoc > div { background: #fff; border: 1px solid var(--line); border-radius: 22px; padding: 22px; }
.fwp-n { display: inline-block; color: var(--blue); background: #eff6ff; border-radius: 999px; padding: 3px 11px; font-size: 12px; font-weight: 700; }
.fwp-psoc h4 { margin: 12px 0 6px; font-size: 17px; letter-spacing: -0.02em; font-weight: 700; }
.fwp-psoc p { margin: 0; color: var(--mute); font-size: 14px; line-height: 1.6; }
.fwp-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.fwp-tags span { color: var(--blue); background: #eff6ff; border: 1px solid #dbeafe; border-radius: 999px; padding: 4px 12px; font-size: 12px; font-weight: 600; }
.fwp-cstags { margin-top: 20px; }

.fwp-band { margin-top: 80px; padding: 84px 0 90px; background: var(--soft); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.fwp-sh { display: grid; grid-template-columns: 1.4fr 1fr; align-items: end; gap: 24px clamp(32px, 6vw, 96px); margin-bottom: 40px; }
.fwp-sh h2 { margin: 0; font-size: clamp(2rem, 4.2vw, 3.25rem); line-height: 1.08; letter-spacing: -0.03em; font-weight: 600; }
.fwp-sh p { margin: 0; justify-self: end; max-width: 44ch; color: var(--mute); line-height: 1.6; font-size: 15.5px; }

.fwp-pills { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 36px; }
.fwp-pill { cursor: pointer; display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 999px; font-size: 12px; font-weight: 500; color: #475569; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 1px 2px #0000000d; transition: all .22s; }
.fwp-pill:hover { background: #f8fafc; }
.fwp-pill.on { color: #fff; background: #0f172a; border-color: #0f172a; box-shadow: 0 4px 12px #0f172a26; }
.fwp-pill i { font-style: normal; opacity: .6; }

.fwp-pgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.fwp-pc { --tint: #edf5ff; --acc: #0067f0; display: flex; flex-direction: column; padding: 12px; border-radius: 26px; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px #0f172a0a, 0 10px 28px -12px #0f172a14; transition: transform .35s, border-color .25s, box-shadow .25s; }
.fwp-pc:hover { transform: translateY(-5px); border-color: color-mix(in srgb, var(--acc) 35%, #e2e8f0); box-shadow: 0 4px 12px #0f172a0d, 0 22px 44px -16px #0067f02e; }
.fwp-pv { padding: 16px 14px; border-radius: 20px; background: radial-gradient(#17203312 1px, #0000 1.2px) 0 0/14px 14px, linear-gradient(160deg, var(--tint), #fff 130%); }
.fwp-pv-img { aspect-ratio: 16/10; border-radius: 14px; overflow: hidden; box-shadow: 0 16px 30px -18px #09244b66; background: #0f172a; }
.fwp-pv-img img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .35s ease; }
.fwp-pc:hover .fwp-pv-img img { transform: scale(1.03); }
.fwp-pb { display: flex; flex-direction: column; flex: 1; padding: 20px 12px 8px; }
.fwp-meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 12px; font-size: 12px; }
.fwp-pc .fwp-n { color: var(--acc); background: var(--tint); }
.fwp-cat { color: #64748b; font-weight: 600; }
.fwp-dt { margin-left: auto; color: #8999af; font-weight: 600; }
.fwp-pb h3 { margin: 0 0 10px; font-size: 19px; line-height: 1.25; letter-spacing: -0.02em; font-weight: 700; color: var(--ink); }
.fwp-pb > p { margin: 0 0 16px; color: #64748b; font-size: 14px; line-height: 1.6; }
.fwp-sol { border-left: 3px solid var(--acc); padding: 2px 0 2px 14px; margin: auto 0 16px; }
.fwp-sol small { display: block; font-size: 12px; font-weight: 700; color: var(--acc); margin-bottom: 3px; }
.fwp-sol p { margin: 0; font-size: 13.5px; line-height: 1.5; color: var(--ink); }
.fwp-go { margin-top: 16px; padding-top: 14px; border-top: 1px solid #eef1f6; display: flex; justify-content: space-between; font-size: 13px; font-weight: 650; color: var(--blue); }
.fwp-more { display: flex; flex-direction: column; align-items: center; gap: 14px; margin-top: 44px; }
.fwp-more span { font-size: 13px; color: var(--mute); }
.fwp-fm { cursor: pointer; display: inline-flex; align-items: center; min-height: 48px; padding: 0 28px; border-radius: 999px; background: #fff; border: 1px solid #cfe0f6; color: #092b57; font-size: 13px; font-weight: 680; transition: all .25s; }
.fwp-fm:hover { background: #087cff; border-color: #087cff; color: #fff; transform: translateY(-2px); }

@media (max-width: 960px) {
  .fwp-fgrid { grid-template-columns: 1fr; }
  .fwp-big { min-height: 380px; }
  .fwp-psoc { grid-template-columns: 1fr; }
  .fwp-pgrid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 760px) {
  .fwp-sh { grid-template-columns: 1fr; gap: 12px; }
  .fwp-sh p { justify-self: start; }
}
@media (max-width: 600px) {
  .fwp-cs { padding: 20px; }
  .fwp-ctrl { flex-wrap: wrap; gap: 14px; }
  .fwp-prog { flex-basis: 100%; order: 3; max-width: none; }
  .fwp-pgrid { grid-template-columns: 1fr; }
}
`;
