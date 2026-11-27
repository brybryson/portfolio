import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { PROJECTS, CATEGORY_META, type Category, type Project } from "@/data/projects";

interface FeaturedItem {
  num: string;
  slug: string;
  title: string;
  role: string;
  ic: string;
  a: string;
  bg: string;
  bd: string;
  desc: string;
  highlights: string[];
  impact: string;
  stats: { label: string; value: string }[];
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
    ic: "shopping_bag",
    a: "#EA6A2E",
    bg: "#FFEFE5",
    bd: "#FFD9C2",
    desc: "Workspace essentials storefront with a built-in AI shopping concierge for instant product recommendations and automated order routing.",
    highlights: [
      "AI Shopping Concierge (Groq LLaMA 3.3)",
      "1-Click Cart & Live Stock Sync",
      "Automated HTML Receipt Dispatch",
      "Executive Revenue & Query Dashboard",
    ],
    impact: "Sub-second AI product guidance & zero manual order receipt work.",
    stats: [
      { value: "< 800ms", label: "AI Response Time" },
      { value: "100%", label: "Auto Receipt Flow" },
      { value: "1-Click", label: "Bundle Cart Add" },
    ],
    tags: ["TanStack Start", "React 19", "Groq AI", "Supabase"],
    liveUrl: "https://northlanestudio.vercel.app/",
    image: "/northlane/northlane.png",
    alt: "Northlane Studio workspace essentials storefront",
  },
  {
    num: "02",
    slug: "lumina-dental-studio",
    title: "Lumina Dental Studio",
    role: "Dental Booking Platform",
    ic: "calendar_month",
    a: "#1F9D6B",
    bg: "#E3F6EC",
    bd: "#BDE8D3",
    desc: "Patient-facing clinic website with 4-step online appointment booking, live slot locking, and a role-based staff management portal.",
    highlights: [
      "4-Step Patient Online Booking",
      "Real-Time Double-Booking Lock",
      "Role-Based Staff & Doctor Portal",
      "Instant Appointment Confirmation",
    ],
    impact: "Eliminated phone scheduling bottlenecks & double-booked slots.",
    stats: [
      { value: "4 Steps", label: "Booking Flow" },
      { value: "0", label: "Double Bookings" },
      { value: "24/7", label: "Self-Service Access" },
    ],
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
    ic: "shield",
    a: "#2F6FE4",
    bg: "#E4EEFF",
    bd: "#C5D9FB",
    desc: "Modern insurance web app where customers compare coverage, calculate instant quotes online, and connect directly with agents.",
    highlights: [
      "Instant Coverage Quote Calculator",
      "Side-by-Side Plan Comparison",
      "Direct Agent Lead Routing",
      "Paperless Digital Onboarding",
    ],
    impact: "Replaced slow paper quote requests with instant self-service estimates.",
    stats: [
      { value: "Instant", label: "Quote Calculation" },
      { value: "3x Faster", label: "Plan Comparison" },
      { value: "100%", label: "Paperless Intake" },
    ],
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
    ic: "smart_toy",
    a: "#7457E6",
    bg: "#EEE8FF",
    bd: "#D8CCFB",
    desc: "Automated Telegram assistant that sends 4x daily ingredient stock digests, reminds staff of shift tasks, and answers store SOP questions.",
    highlights: [
      "4x Daily Ingredient Stock Alerts",
      "Automated Shift Task Reminders",
      "Instant Store SOP AI Q&A",
      "5 Connected n8n Workflows",
    ],
    impact: "Cut daily manual inventory checks & sped up staff onboarding.",
    stats: [
      { value: "5", label: "Active Workflows" },
      { value: "4x / Day", label: "Stock Digests" },
      { value: "24/7", label: "SOP Assistant" },
    ],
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
    ic: "hub",
    a: "#139C86",
    bg: "#DFF5F1",
    bd: "#B5E6DD",
    desc: "Autonomous 8-workflow clinic engine featuring instant allergy alerts to doctors, 2-way calendar sync, post-op follow-ups, and 24/7 patient Q&A.",
    highlights: [
      "Instant Doctor Allergy Triage",
      "2-Way Google Calendar Sync",
      "Automated Post-Op Follow-Ups",
      "24/7 Clinical RAG Patient Q&A",
    ],
    impact: "Zero missed allergy flags & fully automated post-visit patient care.",
    stats: [
      { value: "8", label: "Clinic Workflows" },
      { value: "Real-Time", label: "Allergy Alerts" },
      { value: "24/7", label: "Patient Support" },
    ],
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

function getProjectImages(project?: Project, fallback?: string): string[] {
  if (!project) return fallback ? [fallback] : [];
  const base = Array.isArray(project.image)
    ? project.image
    : project.image
    ? [project.image]
    : [];
  const wf = project.workflows ? project.workflows.flatMap((w) => w.images) : [];
  const combined = Array.from(new Set([...base, ...wf].filter(Boolean)));
  if (combined.length > 0) return combined;
  return fallback ? [fallback] : [];
}

const STATIC_SLIDE_MS = 4000;
const GIF_FALLBACK_MS = 8500;
const gifDurationCache = new Map<string, number>();

function isGifUrl(src: string): boolean {
  return src.toLowerCase().split("?")[0].endsWith(".gif");
}

async function measureGifDuration(src: string): Promise<number> {
  const cached = gifDurationCache.get(src);
  if (cached !== undefined) return cached;
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error("Failed to load gif");
    const buf = await res.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let totalMs = 0;
    for (let i = 0; i < bytes.length - 7; i++) {
      if (bytes[i] === 0x21 && bytes[i + 1] === 0xf9 && bytes[i + 2] === 0x04) {
        const delayCs = bytes[i + 4] | (bytes[i + 5] << 8);
        totalMs += (delayCs < 2 ? 10 : delayCs) * 10;
        i += 7;
      }
    }
    const finalMs = totalMs > 0 ? Math.max(totalMs, STATIC_SLIDE_MS) : GIF_FALLBACK_MS;
    gifDurationCache.set(src, finalMs);
    return finalMs;
  } catch {
    gifDurationCache.set(src, GIF_FALLBACK_MS);
    return GIF_FALLBACK_MS;
  }
}

function useSlideDuration(
  src: string | undefined,
  staticMs = STATIC_SLIDE_MS
): number {
  const [ms, setMs] = useState<number>(() => {
    if (!src || !isGifUrl(src)) return staticMs;
    return gifDurationCache.get(src) ?? GIF_FALLBACK_MS;
  });

  useEffect(() => {
    if (!src || !isGifUrl(src)) {
      setMs(staticMs);
      return;
    }
    const cached = gifDurationCache.get(src);
    if (cached !== undefined) {
      setMs(Math.max(cached, staticMs));
      return;
    }
    let cancelled = false;
    measureGifDuration(src).then((dur) => {
      if (!cancelled) setMs(Math.max(dur, staticMs));
    });
    return () => {
      cancelled = true;
    };
  }, [src, staticMs]);

  return ms;
}

function ProjectSlideshow({
  images,
  alt,
  compact = false,
  onOpenLightbox,
}: {
  images: string[];
  alt: string;
  compact?: boolean;
  onOpenLightbox?: (startIdx: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const currentSrc = images[idx];
  const slideMs = useSlideDuration(currentSrc);

  useEffect(() => {
    setIdx(0);
  }, [images]);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = window.setTimeout(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, slideMs);
    return () => window.clearTimeout(timer);
  }, [idx, images.length, slideMs]);

  if (images.length === 0) return null;

  return (
    <div
      role={onOpenLightbox ? "button" : undefined}
      tabIndex={onOpenLightbox ? 0 : undefined}
      onClick={(e) => {
        if (!onOpenLightbox) return;
        e.stopPropagation();
        onOpenLightbox(idx);
      }}
      onKeyDown={(e) => {
        if (!onOpenLightbox) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onOpenLightbox(idx);
        }
      }}
      aria-label={onOpenLightbox ? `Open ${alt} gallery` : undefined}
      className={`relative w-full h-full overflow-hidden group ${
        onOpenLightbox ? "cursor-zoom-in" : ""
      }`}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={i === 0 ? alt : `${alt} (${i + 1})`}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ease-in-out ${
            i === idx ? "opacity-100 z-[1]" : "opacity-0 z-0"
          }`}
        />
      ))}
      {images.length > 1 && (
        <div
          className={`absolute bottom-2 right-2 z-[2] rounded-full bg-slate-950/65 backdrop-blur-xs text-white font-semibold tabular-nums pointer-events-none ${
            compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
          }`}
        >
          {idx + 1} / {images.length}
        </div>
      )}
    </div>
  );
}

function toConcise(text: string, maxChars = 170): string {
  const cleaned = text.replace(/\(\d+\)\s*/g, "").replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxChars) return cleaned;
  const firstSentence = cleaned.match(/^[^.!?]+[.!?]/);
  if (firstSentence && firstSentence[0].length <= maxChars + 20 && firstSentence[0].length >= 45) {
    return firstSentence[0].trim();
  }
  const sliced = cleaned.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\s]+$/, "")}.`;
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

  // Sticky stacked folder-deck choreography (01 / 05 pattern from /how-i-work)
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [detailImgIdx, setDetailImgIdx] = useState(0);
  const detailScrollRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<{
    title: string;
    images: string[];
    index: number;
  } | null>(null);
  const [cardStyles, setCardStyles] = useState<
    { transform: string; opacity: number; paddingBottom: string }[]
  >([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const allSecRef = useRef<HTMLElement | null>(null);
  const topRailRef = useRef<HTMLDivElement | null>(null);
  const botRailRef = useRef<HTMLDivElement | null>(null);
  const [railOffset, setRailOffset] = useState({ topX: 0, botX: 0 });

  useEffect(() => {
    setDetailImgIdx(0);
    detailScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedProject]);

  const selectedDetailImages = selectedProject ? getProjectImages(selectedProject) : [];
  const detailCurrentSrc = selectedDetailImages[detailImgIdx];
  const detailSlideMs = useSlideDuration(detailCurrentSrc, 5000);

  useEffect(() => {
    if (!selectedProject || lightbox !== null || selectedDetailImages.length <= 1) return;
    const timer = window.setTimeout(() => {
      setDetailImgIdx((prev) => (prev + 1) % selectedDetailImages.length);
    }, detailSlideMs);
    return () => window.clearTimeout(timer);
  }, [selectedProject, lightbox, detailImgIdx, selectedDetailImages.length, detailSlideMs]);

  const lightboxCurrentSrc = lightbox ? lightbox.images[lightbox.index] : undefined;
  const lightboxSlideMs = useSlideDuration(lightboxCurrentSrc);

  useEffect(() => {
    if (!lightbox || lightbox.images.length <= 1) return;
    const timer = window.setTimeout(() => {
      setLightbox((prev) =>
        prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
      );
    }, lightboxSlideMs);
    return () => window.clearTimeout(timer);
  }, [lightbox?.index, lightbox?.images.length, lightboxSlideMs]);

  useEffect(() => {
    if (lightbox !== null || selectedProject !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox, selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightbox) {
        const total = lightbox.images.length;
        if (e.key === "Escape") {
          setLightbox(null);
        } else if (e.key === "ArrowRight" && total > 1) {
          setLightbox((prev) => (prev ? { ...prev, index: (prev.index + 1) % total } : null));
        } else if (e.key === "ArrowLeft" && total > 1) {
          setLightbox((prev) =>
            prev ? { ...prev, index: (prev.index - 1 + total) % total } : null
          );
        }
        return;
      }
      if (selectedProject && e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightbox, selectedProject]);

  useEffect(() => {
    const handleScroll = () => {
      const sec = sectionRef.current;
      const stage = stageRef.current;
      if (!sec || !stage) return;

      const totalScrollable = sec.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.min(
        1,
        Math.max(0, -sec.getBoundingClientRect().top / totalScrollable)
      );
      const active = Math.min(
        FEATURED_ITEMS.length - 1,
        Math.floor(progress * FEATURED_ITEMS.length)
      );
      setActiveIndex(active);

      const stageHeight = stage.offsetHeight;
      const rem = FEATURED_ITEMS.length - 1 - active;
      const tabHeight = 44;

      const newStyles = FEATURED_ITEMS.map((_, i) => {
        let y = 0;
        let s = 1;
        let o = 1;

        if (i < active) {
          const k = active - i;
          y = -k * 10;
          s = 1 - k * 0.03;
          o = 0.78;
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

  const jumpTo = (stepNum: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const totalScrollable = sec.offsetHeight - window.innerHeight;
    const secTop = sec.getBoundingClientRect().top + window.scrollY;
    const targetY = secTop + ((stepNum - 0.5) / FEATURED_ITEMS.length) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const filteredProjects = PROJECTS.filter(
    (p) => selectedCat === "all" || p.category === selectedCat
  );
  const topRowProjects = filteredProjects.filter((_, i) => i % 2 === 0);
  const bottomRowProjects = filteredProjects.filter((_, i) => i % 2 === 1);

  useEffect(() => {
    const updateRails = () => {
      const sec = allSecRef.current;
      if (!sec) return;
      const totalScrollable = sec.offsetHeight - window.innerHeight;
      const p =
        totalScrollable > 0
          ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / totalScrollable))
          : 0;

      const topWidth = topRailRef.current?.scrollWidth || 0;
      const botWidth = botRailRef.current?.scrollWidth || 0;
      const topMax = Math.max(0, topWidth - window.innerWidth + 64);
      const botMax = Math.max(0, botWidth - window.innerWidth + 64);

      const topX = -topMax * (1 - p);
      const botX = -botMax * p;

      setRailOffset({ topX, botX });

      const applyArc = (rail: HTMLDivElement | null, railX: number, isTop: boolean) => {
        if (!rail) return;
        const vw = window.innerWidth;
        const centerScreen = vw / 2;
        const arcHeight = Math.min(54, Math.max(24, vw * 0.038));
        const maxRot = 6.5;

        Array.from(rail.children).forEach((child) => {
          const el = child as HTMLElement;
          const elCenter = el.offsetLeft + el.offsetWidth / 2 + railX;
          const u = (elCenter - centerScreen) / Math.max(vw * 0.48, 260);
          const clampedU = Math.max(-1.35, Math.min(1.35, u));
          const curve = Math.min(1.5, clampedU * clampedU);
          const y = isTop ? arcHeight * curve : -arcHeight * curve;
          const rot = isTop ? clampedU * maxRot : -clampedU * maxRot;
          el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        });
      };

      applyArc(topRailRef.current, topX, true);
      applyArc(botRailRef.current, botX, false);
    };

    window.addEventListener("scroll", updateRails, { passive: true });
    window.addEventListener("resize", updateRails);
    updateRails();
    const raf = window.requestAnimationFrame(updateRails);

    return () => {
      window.removeEventListener("scroll", updateRails);
      window.removeEventListener("resize", updateRails);
      window.cancelAnimationFrame(raf);
    };
  }, [selectedCat, filteredProjects.length]);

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
            <Link className="hover:text-blue-600 transition" to="/experiences-education">Experiences</Link>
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
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/experiences-education" onClick={() => setMobileMenuOpen(false)}>Experiences</Link>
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

      {/* Sticky Stacked Folder Deck (01 / 05 pattern from /how-i-work) */}
      <section
        id="featured"
        ref={sectionRef}
        className="relative w-full h-[340vh] bg-[#f8fafc] border-y border-slate-200/70"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col px-4 sm:px-8 pt-20 pb-6">
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#dbeafe]/60 blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 -right-20 w-[28rem] h-[28rem] rounded-full bg-[#e0f2fe]/60 blur-[130px] pointer-events-none" />

          {/* Clean /tech-reviews Section Header */}
          <div className="relative w-full max-w-6xl mx-auto z-10 mb-2">
            <div className="section-head" style={{ width: "100%", marginBottom: "6px" }}>
              <h2>Featured Work</h2>
              <p>
                Scroll gently or click any folder tab below to jump straight to a featured build.
              </p>
            </div>
          </div>

          {/* Stacked Folder Cards Stage */}
          <div ref={stageRef} className="relative w-full max-w-6xl mx-auto flex-1 min-h-0 mt-4">
            {FEATURED_ITEMS.map((project, i) => {
              const style = cardStyles[i] || {
                transform: "translateY(0px) scale(1)",
                opacity: 1,
                paddingBottom: "0px",
              };
              const toneVars = {
                "--a": project.a,
                "--t": project.bg,
                "--b": project.bd,
                "--pb": style.paddingBottom,
              } as React.CSSProperties;

              const deckImages = getProjectImages(
                PROJECTS.find((p) => p.slug === project.slug),
                project.image
              );

              return (
                <article
                  key={project.slug}
                  onClick={() => {
                    if (i !== activeIndex) jumpTo(i + 1);
                  }}
                  className="process-card"
                  style={{
                    ...toneVars,
                    transform: style.transform,
                    opacity: style.opacity,
                    zIndex: i + 1,
                    cursor: i === activeIndex ? "default" : "pointer",
                  }}
                >
                  {/* Folder Top Lip */}
                  <div
                    className="process-lip"
                    onClick={() => jumpTo(i + 1)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="process-sb">{project.num}</span>
                      <b className="text-[#09244b] truncate">{project.title}</b>
                      <span
                        className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0"
                        style={{ background: project.bg, color: project.a, border: `1px solid ${project.bd}` }}
                      >
                        {project.role}
                      </span>
                    </div>
                    {i !== activeIndex && (
                      <span className="hidden sm:inline text-xs font-medium text-slate-400 shrink-0">
                        Click tab to view →
                      </span>
                    )}
                  </div>

                  {/* Card Content Body (Exact /how-i-work container rhythm & alternating columns) */}
                  <div className="process-cb">
                    <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-stretch min-h-full">
                      {/* Details Column */}
                      <div
                        className={`md:col-span-5 ${
                          i % 2 ? "md:order-2" : ""
                        } flex flex-col justify-center gap-6 py-2`}
                      >
                        <div className="space-y-2.5">
                          <span className="process-ph block">
                            Project {project.num} // {project.role}
                          </span>
                          <h3 className="text-3xl lg:text-[38px] font-extrabold text-[#09244b] tracking-tight leading-[1.12]">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-slate-500 text-base lg:text-[17px] leading-relaxed">
                          {project.desc}
                        </p>

                        <div className="flex flex-wrap gap-2 py-0.5">
                          {project.tags.map((tag) => (
                            <span key={tag} className="process-ch">
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="process-oc mt-1">
                          <span className="material-symbols-outlined">check_circle</span>
                          <div>
                            <b className="text-slate-900">Key Impact:</b> {project.impact}
                          </div>
                        </div>

                        {project.liveUrl && (
                          <div className="flex items-center gap-3 flex-wrap pt-2">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              style={{ background: project.a }}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-bold hover:opacity-90 transition-all duration-200 shadow-sm hover:-translate-y-0.5"
                            >
                              <span>View Live Project</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Visualizer Container Column (.process-vb dotted pastel backdrop) */}
                      <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : ""}`}>
                        <div className="process-vb">
                          <span className="process-tl">
                            <span className="material-symbols-outlined">{project.ic}</span>
                          </span>
                          <div className="w-full max-w-[560px] bg-white border border-[#e5e9f0] rounded-[22px] p-2.5 shadow-[0_24px_44px_-24px_rgba(15,23,42,0.32)]">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-slate-200/70 bg-slate-100">
                              <ProjectSlideshow
                                images={deckImages}
                                alt={project.alt}
                                onOpenLightbox={(startIdx) =>
                                  setLightbox({
                                    title: project.title,
                                    images: deckImages,
                                    index: startIdx,
                                  })
                                }
                              />
                            </div>
                            <div className="grid grid-cols-3 gap-2 pt-2.5 px-1">
                              {project.stats.map((st) => (
                                <div key={st.label} className="process-rw text-center sm:text-left">
                                  <div
                                    className="text-sm font-extrabold leading-tight"
                                    style={{ color: project.a }}
                                  >
                                    {st.value}
                                  </div>
                                  <small className="block truncate mt-0.5">{st.label}</small>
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
        </div>
      </section>

      {/* All Projects — Dual Opposite-Direction Scroll Showcase */}
      <section
        id="all"
        ref={allSecRef}
        className={`relative w-full bg-[#f8faff] border-t border-slate-200 ${
          filteredProjects.length > 6 ? "h-[250vh]" : "py-20"
        }`}
      >
        <div
          className={
            filteredProjects.length > 6
              ? "sticky top-0 h-screen overflow-hidden flex flex-col justify-center gap-2 sm:gap-3 py-14"
              : "overflow-hidden flex flex-col justify-center gap-4 sm:gap-6"
          }
        >
          {/* Top Row: Curves along upper semi-circle (Left -> Right on scroll) */}
          <div className="w-full overflow-visible py-8 sm:py-10">
            <div
              ref={topRailRef}
              style={{ transform: `translate3d(${railOffset.topX}px, 0, 0)` }}
              className={`flex items-stretch gap-5 px-6 sm:px-10 will-change-transform ${
                topRowProjects.length <= 3 ? "justify-center" : "w-max"
              }`}
            >
              {topRowProjects.map((project: Project) => {
                const archiveImages = getProjectImages(project);
                const shortCardTitle = project.name.split(" — ")[0];
                return (
                  <article
                    key={project.slug}
                    onClick={() => setSelectedProject(project)}
                    className="w-[250px] sm:w-[295px] shrink-0 flex flex-col p-2.5 rounded-[22px] bg-white border border-slate-200/90 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:border-blue-300 hover:shadow-[0_20px_40px_-14px_rgba(0,103,240,0.22)] transition-[border-color,box-shadow] duration-300 cursor-pointer will-change-transform"
                  >
                    <div className="aspect-[16/10] rounded-[13px] overflow-hidden border border-slate-100 bg-slate-50">
                      {archiveImages.length > 0 ? (
                        <ProjectSlideshow
                          images={archiveImages}
                          alt={shortCardTitle}
                          compact
                          onOpenLightbox={() => setSelectedProject(project)}
                        />
                      ) : (
                        <div className="fwp-ph">{shortCardTitle}</div>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1">
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0067f0]">
                          {CATEGORY_META[project.category].label}
                        </span>
                        <h3 className="text-sm font-bold text-[#09244b] truncate">
                          {shortCardTitle}
                        </h3>
                      </div>
                      <span className="text-xs font-semibold text-[#0067f0] shrink-0">↗</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Center Typographic Anchor + Filter Pills */}
          <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#09244b]">
              All Projects
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
              Scroll to browse every build or click any card to view the full case study.
            </p>

            <div className="mt-4 flex items-center justify-center flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const count =
                  cat === "all"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                const label = cat === "all" ? "All" : CATEGORY_META[cat].label;
                const isSelected = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCat(cat)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-all ${
                      isSelected
                        ? "bg-[#09244b] text-white border-[#09244b] shadow-sm"
                        : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-[#09244b]"
                    }`}
                  >
                    <span>{label}</span>
                    <span className={`text-[10px] ${isSelected ? "text-slate-300" : "text-slate-400"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Row: Curves along lower semi-circle (Right -> Left on scroll) */}
          {bottomRowProjects.length > 0 && (
            <div className="w-full overflow-visible py-8 sm:py-10">
              <div
                ref={botRailRef}
                style={{ transform: `translate3d(${railOffset.botX}px, 0, 0)` }}
                className={`flex items-stretch gap-5 px-6 sm:px-10 will-change-transform ${
                  bottomRowProjects.length <= 3 ? "justify-center" : "w-max"
                }`}
              >
                {bottomRowProjects.map((project: Project) => {
                  const archiveImages = getProjectImages(project);
                  const shortCardTitle = project.name.split(" — ")[0];
                  return (
                    <article
                      key={project.slug}
                      onClick={() => setSelectedProject(project)}
                      className="w-[250px] sm:w-[295px] shrink-0 flex flex-col p-2.5 rounded-[22px] bg-white border border-slate-200/90 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] hover:border-blue-300 hover:shadow-[0_20px_40px_-14px_rgba(0,103,240,0.22)] transition-[border-color,box-shadow] duration-300 cursor-pointer will-change-transform"
                    >
                      <div className="aspect-[16/10] rounded-[13px] overflow-hidden border border-slate-100 bg-slate-50">
                        {archiveImages.length > 0 ? (
                          <ProjectSlideshow
                            images={archiveImages}
                            alt={shortCardTitle}
                            compact
                            onOpenLightbox={() => setSelectedProject(project)}
                          />
                        ) : (
                          <div className="fwp-ph">{shortCardTitle}</div>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#0067f0]">
                            {CATEGORY_META[project.category].label}
                          </span>
                          <h3 className="text-sm font-bold text-[#09244b] truncate">
                            {shortCardTitle}
                          </h3>
                        </div>
                        <span className="text-xs font-semibold text-[#0067f0] shrink-0">↗</span>
                      </div>
                    </article>
                  );
                })}
              </div>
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
              <Link to="/experiences-education">Experiences</Link>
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

      {/* ================= ALL PROJECTS CASE STUDY MODAL (photo-allprojects-viewing) ================= */}
      {selectedProject && (() => {
        const detailImages = getProjectImages(selectedProject);
        const safeImgIdx = detailImgIdx < detailImages.length ? detailImgIdx : 0;
        const shortTitle = selectedProject.name.split(" — ")[0];
        const liveHref = selectedProject.liveUrl || selectedProject.demoUrl;
        const curIdx = PROJECTS.findIndex((p) => p.slug === selectedProject.slug);
        const prevProj = PROJECTS[(curIdx - 1 + PROJECTS.length) % PROJECTS.length];
        const nextProj = PROJECTS[(curIdx + 1) % PROJECTS.length];

        return (
          <div
            ref={detailScrollRef}
            className="fixed inset-0 z-[60] overflow-y-auto bg-white text-[#09244b] animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-label={`${shortTitle} case study`}
          >
            {/* Midnight Hero Matching photo-allprojects-viewing.html */}
            <div className="fwp-pv-hero">
              <div className="fwp-pv-atm" aria-hidden="true">
                <div className="fwp-pv-stars" />
                <i className="fwp-pv-beam" style={{ left: "17%" }} />
                <i className="fwp-pv-beam" style={{ left: "43%" }} />
                <i className="fwp-pv-beam" style={{ left: "68%" }} />
                <i className="fwp-pv-beam" style={{ left: "84%" }} />
              </div>

              <button
                type="button"
                aria-label="Close project view"
                onClick={() => setSelectedProject(null)}
                className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[65] w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#09244b] shadow-lg border border-slate-200/80 grid place-items-center transition hover:scale-105 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>

              <div className="fwp-pv-w">
                <div className="fwp-pv-crumb">
                  <button type="button" onClick={() => setSelectedProject(null)}>
                    ← All projects
                  </button>
                  <span>/</span>
                  <b>{selectedProject.slug}</b>
                </div>
                <h1>{shortTitle}</h1>
                <p className="fwp-pv-sub">
                  {PLAIN_COPY[selectedProject.slug] || toConcise(selectedProject.summary, 150)}
                </p>
                <div className="fwp-pv-acts">
                  {liveHref && (
                    <a
                      className="fwp-pv-hp"
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live project ↗
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      className="fwp-pv-hs"
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Floating Browser Frame Gallery */}
            {detailImages.length > 0 && (
              <section className="fwp-pv-lift">
                <div className="fwp-pv-w">
                  <div className="fwp-pv-gal">
                    <div className="fwp-pv-fr">
                      <div className="fwp-pv-bar">
                        <i />
                        <i />
                        <i />
                        <span>{selectedProject.slug}</span>
                      </div>
                      <div className="relative">
                        <button
                          type="button"
                          className="fwp-pv-gv"
                          aria-label="Open image gallery"
                          onClick={() =>
                            setLightbox({
                              title: shortTitle,
                              images: detailImages,
                              index: safeImgIdx,
                            })
                          }
                        >
                          {detailImages.map((src, idx) => (
                            <img
                              key={src}
                              src={src}
                              alt={`${shortTitle} preview ${idx + 1}`}
                              className={`transition-opacity duration-700 ease-in-out ${
                                idx === safeImgIdx ? "opacity-100 z-[1]" : "opacity-0 z-0"
                              }`}
                            />
                          ))}
                          <span className="fwp-pv-exp z-[2]">Expand ⤢</span>
                        </button>

                        {detailImages.length > 1 && (
                          <>
                            <button
                              type="button"
                              aria-label="Previous image"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDetailImgIdx(
                                  (safeImgIdx - 1 + detailImages.length) % detailImages.length
                                );
                              }}
                              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-[3] w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#09244b] hover:text-[#0067f0] shadow-md border border-slate-200/80 grid place-items-center transition hover:scale-105 cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[20px]">
                                chevron_left
                              </span>
                            </button>
                            <button
                              type="button"
                              aria-label="Next image"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDetailImgIdx((safeImgIdx + 1) % detailImages.length);
                              }}
                              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-[3] w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#09244b] hover:text-[#0067f0] shadow-md border border-slate-200/80 grid place-items-center transition hover:scale-105 cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[20px]">
                                chevron_right
                              </span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="fwp-pv-gb">
                      {detailImages.length > 1 && (
                        <div className="fwp-pv-gth" role="tablist" aria-label="Project images">
                          {detailImages.map((src, idx) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => setDetailImgIdx(idx)}
                              className={`fwp-pv-thb ${idx === safeImgIdx ? "on" : ""}`}
                              aria-label={`Image ${idx + 1}`}
                            >
                              <img src={src} alt={`${shortTitle} view ${idx + 1}`} />
                            </button>
                          ))}
                        </div>
                      )}
                      <span className="fwp-pv-gcap">
                        <b>
                          {safeImgIdx + 1} / {detailImages.length}
                        </b>{" "}
                        · {shortTitle}
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* How It Works & Impact + Clean Project Details */}
            <section>
              <div className="fwp-pv-w fwp-pv-two">
                <div>
                  <div className="fwp-pv-sh2">
                    <h2>How It Works &amp; Impact</h2>
                  </div>

                  <article
                    className="fwp-pv-blk"
                    style={{ "--tint": "#FFF1E8", "--acc": "#E8833A" } as React.CSSProperties}
                  >
                    <div className="fwp-pv-bh">
                      <span className="fwp-pv-n">01</span>
                      <span className="fwp-pv-bl">The Challenge</span>
                    </div>
                    <p>{toConcise(selectedProject.problem, 165)}</p>
                  </article>

                  <article
                    className="fwp-pv-blk"
                    style={{ "--tint": "#EDF5FF", "--acc": "#0067f0" } as React.CSSProperties}
                  >
                    <div className="fwp-pv-bh">
                      <span className="fwp-pv-n">02</span>
                      <span className="fwp-pv-bl">What Was Built</span>
                    </div>
                    <p>{toConcise(selectedProject.solution, 175)}</p>
                  </article>

                  <article
                    className="fwp-pv-blk"
                    style={{ "--tint": "#EAF8F1", "--acc": "#1E9E68" } as React.CSSProperties}
                  >
                    <div className="fwp-pv-bh">
                      <span className="fwp-pv-n">03</span>
                      <span className="fwp-pv-bl">Outcome &amp; Impact</span>
                    </div>
                    <p>{toConcise(selectedProject.outcome, 165)}</p>
                  </article>
                </div>

                <aside className="fwp-pv-aside">
                  <div className="fwp-pv-card">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#EDF5FF] text-[#0067f0] text-[11px] font-bold uppercase tracking-wider">
                        {CATEGORY_META[selectedProject.category].label}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        {formatDateLabel(selectedProject.date)}
                      </span>
                    </div>

                    <h3>Project Details</h3>
                    <div className="mt-3 p-3.5 rounded-2xl bg-[#f8faff] border border-[#dce4f2]">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Role
                      </div>
                      <div className="text-sm font-semibold text-[#09244b] mt-0.5">
                        {selectedProject.role || "Full-Stack Developer & AI Systems Architect"}
                      </div>
                    </div>

                    <h4>Tech Stack</h4>
                    <div className="fwp-pv-tags">
                      {selectedProject.stack.slice(0, 8).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {liveHref && (
                      <a
                        href={liveHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#09244b] text-white text-xs font-bold hover:bg-[#0067f0] transition shadow-xs"
                      >
                        <span>View Live Project</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </aside>
              </div>
            </section>

            {/* Previous / Next System Navigation */}
            <section className="fwp-pv-band">
              <div className="fwp-pv-w">
                <div className="fwp-pv-pn">
                  <button
                    type="button"
                    className="fwp-pv-pnc text-left"
                    onClick={() => setSelectedProject(prevProj)}
                  >
                    {getProjectImages(prevProj)[0] ? (
                      <img
                        src={getProjectImages(prevProj)[0]}
                        alt={prevProj.name}
                        className="fwp-pv-th object-cover object-top"
                      />
                    ) : (
                      <span className="fwp-pv-th bg-[#0067f0]/15" />
                    )}
                    <span className="min-w-0">
                      <small>Previous system</small>
                      <b className="truncate">{prevProj.name.split(" — ")[0]}</b>
                      <span className="c">{CATEGORY_META[prevProj.category].label}</span>
                    </span>
                    <span className="ar" aria-hidden="true">
                      ←
                    </span>
                  </button>

                  <button
                    type="button"
                    className="fwp-pv-pnc nx"
                    onClick={() => setSelectedProject(nextProj)}
                  >
                    {getProjectImages(nextProj)[0] ? (
                      <img
                        src={getProjectImages(nextProj)[0]}
                        alt={nextProj.name}
                        className="fwp-pv-th object-cover object-top"
                      />
                    ) : (
                      <span className="fwp-pv-th bg-[#0067f0]/15" />
                    )}
                    <span className="min-w-0">
                      <small>Next system</small>
                      <b className="truncate">{nextProj.name.split(" — ")[0]}</b>
                      <span className="c">{CATEGORY_META[nextProj.category].label}</span>
                    </span>
                    <span className="ar" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>

                <div className="fwp-pv-all">
                  <button
                    type="button"
                    className="fwp-pv-fm"
                    onClick={() => setSelectedProject(null)}
                  >
                    Explore all projects ↑
                  </button>
                </div>
              </div>
            </section>
          </div>
        );
      })()}

      {/* ================= IMAGE SLIDESHOW COVERFLOW MODAL ================= */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#0A1628]/40 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} image slideshow`}
          onClick={() => setLightbox(null)}
        >
          <div
            className="w-full max-w-[94vw] xl:max-w-[1360px] rounded-[28px] bg-[#F4F7FB] border border-slate-200/90 shadow-[0_32px_80px_-20px_rgba(10,22,40,0.3)] overflow-hidden flex flex-col max-h-[94vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-3 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
              <div className="flex items-center gap-3 min-w-0">
                {lightbox.images.length > 1 && (
                  <span className="px-2.5 py-1 rounded-full bg-[#EBF2FE] border border-blue-200/70 text-[#1D63ED] text-xs font-bold tabular-nums shrink-0">
                    {lightbox.index + 1} / {lightbox.images.length}
                  </span>
                )}
                <h3 className="text-sm sm:text-base font-bold text-[#0A1628] truncate">
                  {lightbox.title}
                </h3>
              </div>

              <button
                aria-label="Close slideshow"
                onClick={() => setLightbox(null)}
                className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-[#0A1628] grid place-items-center transition cursor-pointer shrink-0"
                type="button"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Coverflow Stage (for 2+ images) or Single Centered Card */}
            <div className="relative py-5 sm:py-6 px-2 sm:px-6 flex flex-col items-center justify-center overflow-hidden">
              {lightbox.images.length === 1 ? (
                <div className="w-full max-w-6xl aspect-[16/10] max-h-[76vh] rounded-[22px] bg-white border border-slate-200/90 p-1.5 shadow-[0_24px_60px_-15px_rgba(10,22,40,0.16)] overflow-hidden">
                  <img
                    src={lightbox.images[0]}
                    alt={lightbox.title}
                    className="w-full h-full object-contain rounded-[14px] bg-slate-50"
                  />
                </div>
              ) : (
                <>
                  <div className="relative w-full flex items-center justify-center">
                    {/* Left Flanking Arrow */}
                    <button
                      aria-label="Previous image"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.images.length) % prev.images.length,
                              }
                            : null
                        )
                      }
                      className="z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white border border-slate-200/90 text-[#0A1628] hover:text-[#1D63ED] shadow-[0_8px_20px_-6px_rgba(10,22,40,0.14)] flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 ml-1 sm:ml-2 cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                    </button>

                    {/* 3D Coverflow Stage */}
                    <div className="fwp-cf-stage flex-1 overflow-visible">
                      {lightbox.images.map((src, i) => {
                        const total = lightbox.images.length;
                        let diff = i - lightbox.index;
                        if (diff > total / 2) diff -= total;
                        if (diff < -total / 2) diff += total;

                        let offsetAttr = "hidden-right";
                        if (diff === 0) offsetAttr = "0";
                        else if (diff === -1) offsetAttr = "-1";
                        else if (diff === 1) offsetAttr = "1";
                        else if (diff === -2) offsetAttr = "-2";
                        else if (diff === 2) offsetAttr = "2";
                        else if (diff < -2) offsetAttr = "hidden-left";

                        return (
                          <div
                            key={src}
                            data-offset={offsetAttr}
                            onClick={() => {
                              if (diff !== 0) {
                                setLightbox((prev) => (prev ? { ...prev, index: i } : null));
                              }
                            }}
                            className="fwp-cf-card"
                          >
                            <div className="fwp-cf-dimmer" />
                            <img
                              src={src}
                              alt={`${lightbox.title} slide ${i + 1}`}
                              className="w-full h-full object-contain bg-white p-0.5"
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Flanking Arrow */}
                    <button
                      aria-label="Next image"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? { ...prev, index: (prev.index + 1) % prev.images.length }
                            : null
                        )
                      }
                      className="z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white border border-slate-200/90 text-[#0A1628] hover:text-[#1D63ED] shadow-[0_8px_20px_-6px_rgba(10,22,40,0.14)] flex items-center justify-center transition-all hover:scale-105 active:scale-95 shrink-0 mr-1 sm:mr-2 cursor-pointer"
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </button>
                  </div>

                  {/* Morphing Dot Pagination */}
                  <div
                    className="mt-6 flex items-center justify-center gap-2"
                    role="tablist"
                    aria-label="Gallery slides"
                  >
                    {lightbox.images.map((src, idx) => (
                      <button
                        key={src}
                        type="button"
                        aria-label={`View slide ${idx + 1}`}
                        onClick={() =>
                          setLightbox((prev) => (prev ? { ...prev, index: idx } : null))
                        }
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          lightbox.index === idx
                            ? "w-7 bg-[#1D63ED]"
                            : "w-2 bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const FEATURED_WORKS_CSS = `
.fwp-cf-stage {
  position: relative;
  width: 100%;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  touch-action: pan-y;
}
@media (min-width: 640px) { .fwp-cf-stage { height: 440px; } }
@media (min-width: 1024px) { .fwp-cf-stage { height: 540px; } }

.fwp-cf-card {
  position: absolute;
  width: min(86vw, 820px);
  aspect-ratio: 16 / 10;
  border-radius: 22px;
  background: #ffffff;
  border: 1px solid rgba(10, 22, 40, 0.08);
  overflow: hidden;
  cursor: pointer;
  will-change: transform, opacity, filter;
  transition:
    transform 550ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 550ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 550ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 400ms ease;
}
.fwp-cf-card[data-offset="0"] {
  transform: translate3d(0, 0, 0) scale(1);
  z-index: 30;
  opacity: 1;
  cursor: default;
  border-color: rgba(29, 99, 237, 0.24);
  box-shadow: 0 28px 60px -15px rgba(10, 22, 40, 0.16), 0 10px 24px -8px rgba(29, 99, 237, 0.10);
}
.fwp-cf-card[data-offset="-1"] {
  transform: translate3d(-56%, 0, 0) scale(0.84);
  z-index: 20;
  opacity: 0.94;
  box-shadow: 0 18px 36px -14px rgba(10, 22, 40, 0.12);
}
.fwp-cf-card[data-offset="1"] {
  transform: translate3d(56%, 0, 0) scale(0.84);
  z-index: 20;
  opacity: 0.94;
  box-shadow: 0 18px 36px -14px rgba(10, 22, 40, 0.12);
}
.fwp-cf-card[data-offset="-2"] {
  transform: translate3d(-98%, 0, 0) scale(0.70);
  z-index: 10;
  opacity: 0.72;
  box-shadow: 0 12px 24px -12px rgba(10, 22, 40, 0.08);
}
.fwp-cf-card[data-offset="2"] {
  transform: translate3d(98%, 0, 0) scale(0.70);
  z-index: 10;
  opacity: 0.72;
  box-shadow: 0 12px 24px -12px rgba(10, 22, 40, 0.08);
}
.fwp-cf-card[data-offset="hidden-left"] {
  transform: translate3d(-125%, 0, 0) scale(0.58);
  z-index: 1;
  opacity: 0;
  pointer-events: none;
}
.fwp-cf-card[data-offset="hidden-right"] {
  transform: translate3d(125%, 0, 0) scale(0.58);
  z-index: 1;
  opacity: 0;
  pointer-events: none;
}

.fwp-cf-dimmer {
  position: absolute;
  inset: 0;
  background: rgba(244, 247, 251, 0.28);
  backdrop-filter: blur(0.5px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 550ms cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 15;
}
.fwp-cf-card[data-offset="-1"] .fwp-cf-dimmer,
.fwp-cf-card[data-offset="1"] .fwp-cf-dimmer { opacity: 0.65; }
.fwp-cf-card[data-offset="-2"] .fwp-cf-dimmer,
.fwp-cf-card[data-offset="2"] .fwp-cf-dimmer { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .fwp-cf-card, .fwp-cf-dimmer { transition: none !important; }
}

.fwp-wrap { width: min(1360px, calc(100% - 48px)); margin: 0 auto; }
.fwp-band { padding: 112px 0 96px; background: #f8faff; border-top: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }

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

/* Case Study Modal (photo-allprojects-viewing.html) */
.fwp-pv-w { width: min(1240px, 100% - 48px); margin: 0 auto; }
.fwp-pv-hero { position: relative; isolation: isolate; overflow: hidden; text-align: center; color: #fff; padding: 92px 0 176px; }
.fwp-pv-atm { position: absolute; inset: 0; z-index: -1; overflow: hidden; background: radial-gradient(76% 40% at 50% 64%, #0075fffa, #0067f0d4 28%, #004cb94d 61%, #0000 78%), radial-gradient(42% 25% at 49% 18%, #1b70ff6b, #0000 75%), radial-gradient(70% 45% at 50% -10%, #102e62, #071831 58%, #06152e); }
.fwp-pv-atm::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #0000, #2286ff21 31%, #0000 37%, #2c90ff2e 51%, #0000 56%, #1571ff1f 72%, #0000 78%); }
.fwp-pv-atm::after { content: ""; position: absolute; inset: 0; background: linear-gradient(#0000 47%, #cee5ff8c 73%, #fff); }
.fwp-pv-stars { position: absolute; inset: 0; opacity: .75; background-image: radial-gradient(1px 1px at 9% 19%, #d9edff 98%, #0000), radial-gradient(1px 1px at 24% 14%, #b8dcff 98%, #0000), radial-gradient(1px 1px at 48% 16%, #c7e5ff 98%, #0000), radial-gradient(1px 1px at 69% 17%, #d9edff 98%, #0000), radial-gradient(1px 1px at 91% 20%, #c8e4ff 98%, #0000), radial-gradient(1px 1px at 13% 45%, #fff 98%, #0000), radial-gradient(1px 1px at 88% 48%, #d8edff 98%, #0000), radial-gradient(1px 1px at 35% 33%, #fff 98%, #0000); }
.fwp-pv-beam { position: absolute; top: 0; width: 2px; height: 100%; opacity: .35; filter: blur(2px); background: linear-gradient(#0000, #4ca6ffa6, #0000); }
.fwp-pv-crumb { display: inline-flex; align-items: center; gap: 10px; max-width: 100%; padding: 6px 14px; border-radius: 999px; font-size: 12px; color: #eaf4ff; background: #2a7ee03b; border: 1px solid #bcdcff59; backdrop-filter: blur(12px); }
.fwp-pv-crumb button { font-weight: 600; background: none; border: 0; color: inherit; cursor: pointer; padding: 0; }
.fwp-pv-crumb button:hover { text-decoration: underline; }
.fwp-pv-crumb b { font-weight: 500; opacity: .85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fwp-pv-hero h1 { margin: 22px auto 0; max-width: 980px; font-size: clamp(34px, 5vw, 66px); line-height: 1.06; letter-spacing: -.05em; font-weight: 650; text-wrap: balance; color: #fff; }
.fwp-pv-sub { max-width: 680px; margin: 18px auto 0; color: #ebf4ffd6; font-size: clamp(15px, 1.4vw, 18px); line-height: 1.65; }
.fwp-pv-acts { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
.fwp-pv-hp, .fwp-pv-hs { display: inline-flex; align-items: center; gap: 9px; min-height: 46px; padding: 0 24px; border-radius: 999px; font-size: 13px; font-weight: 680; transition: transform .25s, background .25s; }
.fwp-pv-hp { background: #fff; color: #09244b; box-shadow: 0 8px 24px #00184833; }
.fwp-pv-hs { background: #ffffff14; color: #fff; border: 1px solid #deefff7a; backdrop-filter: blur(8px); }
.fwp-pv-hp:hover, .fwp-pv-hs:hover { transform: translateY(-2px); }
.fwp-pv-hs:hover { background: #ffffff29; }

.fwp-pv-lift { position: relative; z-index: 3; margin-top: -112px; }
.fwp-pv-gal { padding: 14px; border-radius: 32px; background: #fff; border: 1px solid #dce4f2; box-shadow: 0 30px 70px -30px #09244b66, 0 8px 24px -12px #09244b26; }
.fwp-pv-fr { border-radius: 20px; overflow: hidden; border: 1px solid #dce4f2; background: #f4f7fe; }
.fwp-pv-bar { display: flex; align-items: center; gap: 6px; padding: 11px 16px; border-bottom: 1px solid #dce4f2; background: linear-gradient(#fff, #f5f9ff); }
.fwp-pv-bar i { width: 9px; height: 9px; border-radius: 50%; background: #d3e2f6; }
.fwp-pv-bar span { margin: 0 auto; font-size: 11px; color: #7587a0; background: #eef4fc; border-radius: 999px; padding: 4px 16px; }
.fwp-pv-gv { position: relative; display: block; width: 100%; aspect-ratio: 16/9; max-height: 600px; padding: 0; border: 0; background: #0b1224; cursor: zoom-in; }
.fwp-pv-gv img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.fwp-pv-exp { position: absolute; right: 16px; bottom: 16px; padding: 9px 16px; border-radius: 999px; background: #fffffff2; color: #09244b; font-size: 12px; font-weight: 680; box-shadow: 0 12px 30px #00184838; opacity: 0; transform: translateY(8px); transition: .3s; }
.fwp-pv-gv:hover .fwp-pv-exp { opacity: 1; transform: none; }
.fwp-pv-gb { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 4px 2px; flex-wrap: wrap; }
.fwp-pv-gth { display: flex; gap: 10px; overflow-x: auto; padding: 2px; }
.fwp-pv-thb { position: relative; flex: none; width: 96px; aspect-ratio: 16/10; padding: 0; border: 2px solid transparent; border-radius: 12px; overflow: hidden; background: #0b1224; opacity: .6; transition: .2s; cursor: pointer; }
.fwp-pv-thb:hover { opacity: 1; }
.fwp-pv-thb.on { opacity: 1; border-color: #0067f0; box-shadow: 0 0 0 3px #0067f02e; }
.fwp-pv-thb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.fwp-pv-gcap { font-size: 13px; color: #55607a; margin-left: auto; }
.fwp-pv-gcap b { color: #09244b; }
.fwp-pv-fm { display: inline-flex; align-items: center; min-height: 44px; padding: 0 24px; border-radius: 999px; background: #fff; border: 1px solid #cfe0f6; color: #092b57; font-size: 13px; font-weight: 680; transition: all .25s; cursor: pointer; }
.fwp-pv-fm:hover { background: #087cff; border-color: #087cff; color: #fff; transform: translateY(-2px); }

.fwp-pv-two { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 36px; align-items: start; margin-top: 56px; }
.fwp-pv-sh2 { margin-bottom: 22px; }
.fwp-pv-sh2 h2 { margin: 0; font-size: clamp(26px, 3.2vw, 38px); line-height: 1.1; letter-spacing: -.035em; font-weight: 700; color: #09244b; }
.fwp-pv-blk { margin-bottom: 16px; padding: 22px 24px; border-radius: 24px; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 1px 3px #0f172a0a, 0 10px 28px -14px #0f172a1f; transition: border-color .25s; }
.fwp-pv-blk:hover { border-color: color-mix(in srgb, var(--acc) 40%, #e2e8f0); }
.fwp-pv-bh { display: flex; align-items: center; gap: 12px; padding-bottom: 12px; margin-bottom: 12px; border-bottom: 1px solid #eef1f6; }
.fwp-pv-n { display: inline-block; color: var(--acc); background: var(--tint); border-radius: 999px; padding: 3px 11px; font-size: 12px; font-weight: 700; }
.fwp-pv-bl { font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--acc); }
.fwp-pv-blk p { margin: 0; color: #3b4a66; font-size: 15px; line-height: 1.7; }

.fwp-pv-aside { position: sticky; top: 32px; }
.fwp-pv-card { padding: 24px; border-radius: 26px; background: #fff; border: 1px solid #dce4f2; box-shadow: 0 22px 48px -28px #09244b45; }
.fwp-pv-card h3 { margin: 0; font-size: 19px; letter-spacing: -.03em; font-weight: 700; color: #09244b; }
.fwp-pv-card h4 { margin: 20px 0 10px; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: #3385e8; font-weight: 700; }
.fwp-pv-tags { display: flex; flex-wrap: wrap; gap: 7px; }
.fwp-pv-tags span { color: #0067f0; background: #eff6ff; border: 1px solid #dbeafe; border-radius: 999px; padding: 5px 11px; font-size: 12px; font-weight: 600; }

.fwp-pv-band { margin-top: 84px; padding: 72px 0 80px; background: #f4f7fe; border-top: 1px solid #dce4f2; }
.fwp-pv-pn { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.fwp-pv-pnc { display: flex; align-items: center; gap: 16px; padding: 12px 20px 12px 12px; border-radius: 26px; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 10px 28px -14px #0f172a1f; transition: transform .3s, border-color .25s, box-shadow .25s; cursor: pointer; }
.fwp-pv-pnc:hover { transform: translateY(-4px); border-color: #93c5fd; box-shadow: 0 22px 44px -18px #0067f02e; }
.fwp-pv-pnc.nx { flex-direction: row-reverse; text-align: right; }
.fwp-pv-pnc .fwp-pv-th { flex: none; width: 96px; aspect-ratio: 16/10; border-radius: 16px; border: 1px solid #dce4f2; }
.fwp-pv-pnc small { display: block; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; font-weight: 700; color: #3385e8; }
.fwp-pv-pnc b { display: block; margin: 4px 0; font-size: 17px; line-height: 1.3; color: #09244b; }
.fwp-pv-pnc span.c { font-size: 12px; color: #55607a; }
.fwp-pv-pnc .ar { margin: 0 0 0 auto; color: #0067f0; font-weight: 700; font-size: 20px; }
.fwp-pv-pnc.nx .ar { margin: 0 auto 0 0; }
.fwp-pv-all { display: flex; justify-content: center; margin-top: 36px; }

@media (max-width: 980px) { .fwp-pv-two { grid-template-columns: 1fr; } .fwp-pv-aside { position: static; } }
@media (max-width: 760px) { .fwp-pv-pn { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .fwp-pv-blk { padding: 20px; } .fwp-pv-thb { width: 80px; } }
`;
