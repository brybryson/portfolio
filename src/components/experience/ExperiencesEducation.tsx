import { useState, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";

interface RoleItem {
  n: string;
  co: string;
  d: string;
  dur: string;
  cur?: boolean;
  t: [string, string];
  a: string;
  b: string;
  ico: string;
  p: string[];
  g: string[];
}

const ROLES: RoleItem[] = [
  {
    n: "Freelance Full-Stack Developer",
    co: "Self-Employed",
    d: "Jun 2024 → Present",
    dur: "2+ years",
    cur: true,
    t: ["#EDF5FF", "#0067f0"],
    a: "#1a3f94",
    b: "#2a6df0",
    ico: "i-ly-exp",
    p: [
      "Architected end-to-end custom web and mobile platforms for diverse client requirements.",
      "Engineered scalable full-stack applications with React, Next.js 15, TypeScript, and Supabase/PostgreSQL.",
      "Implemented high-converting UI/UX conversion funnels and integrated modern AI tooling to accelerate delivery cycles.",
    ],
    g: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "Tailwind CSS",
    ],
  },
  {
    n: "Intern Developer",
    co: "OneNetworx Marketing",
    d: "May 2026 → Jun 2026",
    dur: "2 months",
    t: ["#F1EDFF", "#7B5CE6"],
    a: "#6d4ae0",
    b: "#a78bfa",
    ico: "i-gl-exp",
    p: [
      "Engineered responsive insurance client portals using React, Vite, and Tailwind CSS.",
      "Built dynamic multi-step insurance quote funnels with client-side state validation.",
      "Migrated email delivery infrastructure to Gmail REST API via secure OAuth2 tokens.",
      "Architected real-time data sync with Supabase (PostgreSQL) and serverless database triggers.",
    ],
    g: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Gmail OAuth2 API",
      "Supabase (PostgreSQL)",
      "Git",
    ],
  },
  {
    n: "Intern Developer",
    co: "JLabs Innovatech Inc.",
    d: "Mar 2026 → Apr 2026",
    dur: "2 months",
    t: ["#FFF1E8", "#E8833A"],
    a: "#c2410c",
    b: "#fb923c",
    ico: "i-ph-exp",
    p: [
      "Contributed to cross-platform mobile solutions using React Native, Expo, and TypeScript.",
      "Integrated intelligent AI assistants using the Anthropic Claude API with strict Zod schema validation.",
      "Debugged and optimized real-time state synchronization flows across mobile devices.",
      "Collaborated within fast-paced Agile sprint cycles utilizing ClickUp, Jira, and Git.",
    ],
    g: [
      "React Native",
      "Expo",
      "TypeScript",
      "Anthropic Claude API",
      "Zod",
      "ClickUp",
      "Git",
    ],
  },
  {
    n: "Software Developer Intern",
    co: "NLP Business Development Services",
    d: "Nov 2025 → Feb 2026",
    dur: "4 months",
    t: ["#EAF8F1", "#1E9E68"],
    a: "#047857",
    b: "#34d399",
    ico: "i-db-exp",
    p: [
      "Engineered business management modules with React, Next.js, PostgreSQL, and Prisma ORM.",
      "Maintained and modernized legacy PHP and CodeIgniter database workflows.",
      "Modernized legacy UI/UX interfaces to responsive, accessible dark-mode standards.",
      "Accelerated development velocity by integrating AI tooling into the Bitbucket CI/CD pipeline.",
    ],
    g: [
      "React",
      "Next.js",
      "PostgreSQL",
      "Prisma ORM",
      "PHP",
      "CodeIgniter",
      "Bitbucket",
    ],
  },
];

interface HonorItem {
  ico: string;
  title: string;
  sub?: string;
  top?: boolean;
}

const UNI_HONORS: HonorItem[] = [
  { ico: "i-tr-exp", title: "Summa Cum Laude", sub: "Highest Latin academic honor", top: true },
  {
    ico: "i-aw-exp",
    title: "100% Full Merit Blue Scholar",
    sub: "Full tuition merit scholarship (all academic terms)",
    top: true,
  },
  {
    ico: "i-aw-exp",
    title: "Academic Excellence Award",
    sub: "Top-ranked IT Department award (2025–2026)",
  },
  {
    ico: "i-st-exp",
    title: "Consistent First Honor Dean’s Lister",
    sub: "Top GPA standing across all 4 academic years",
  },
  {
    ico: "i-st-exp",
    title: "Former Chief Creative Officer",
    sub: "Google Developer Student Clubs (GDSC) NU Fairview",
  },
  {
    ico: "i-tr-exp",
    title: "Champion – UI/UX Design Competition",
    sub: "1st place for interface design & user journey",
  },
  {
    ico: "i-tr-exp",
    title: "Champion – Networking Competition",
    sub: "1st place in network topology & infrastructure",
  },
  {
    ico: "i-aw-exp",
    title: "Sole Awardee – Best Web Game Design",
    sub: "XOXO interactive web game architecture",
  },
];

const HS_HONORS: HonorItem[] = [
  { ico: "i-aw-exp", title: "With High Honors" },
  { ico: "i-aw-exp", title: "Silver Seal of Excellence" },
  {
    ico: "i-st-exp",
    title: "Special Citation in Journalism",
    sub: "Photojournalism, English category",
  },
];

export function ExperiencesEducation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openRoleIdx, setOpenRoleIdx] = useState<number | null>(0);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Reveal animations on scroll
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".exp-rv"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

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
          <symbol id="i-aw-exp" viewBox="0 0 24 24">
            <circle cx="12" cy="9" r="6" />
            <path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" />
          </symbol>
          <symbol id="i-st-exp" viewBox="0 0 24 24">
            <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
          </symbol>
          <symbol id="i-tr-exp" viewBox="0 0 24 24">
            <path d="M6 4h12v5a6 6 0 0 1-12 0zM6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3M12 15v4M8 21h8" />
          </symbol>
          <symbol id="i-ly-exp" viewBox="0 0 24 24">
            <path d="M12 2 2 7l10 5 10-5z" />
            <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
          </symbol>
          <symbol id="i-gl-exp" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20" />
          </symbol>
          <symbol id="i-ph-exp" viewBox="0 0 24 24">
            <rect x="5" y="2" width="14" height="20" rx="3" />
            <path d="M12 18h.01" />
          </symbol>
          <symbol id="i-db-exp" viewBox="0 0 24 24">
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
          </symbol>
          <symbol id="i-us-exp" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
          </symbol>
          <symbol id="i-cm-exp" viewBox="0 0 24 24">
            <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
            <circle cx="12" cy="13" r="4" />
          </symbol>
          <symbol id="i-br-exp" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
          </symbol>
          <symbol id="i-cl-exp" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
          <symbol id="i-gc-exp" viewBox="0 0 24 24">
            <path d="M2 9l10-5 10 5-10 5z" />
            <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
          </symbol>
          <symbol id="i-cv-exp" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </symbol>
        </defs>
      </svg>

      {/* Top Floating Navbar (Identical to /tech-reviews) */}
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto h-14 pl-4 pr-2 rounded-full bg-white/80 backdrop-blur-xl border border-slate-200/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,.15)] flex items-center justify-between gap-4">
          <Link to="/tech-reviews" className="flex items-center gap-2.5 shrink-0" aria-label="Bryant Melliza — home">
            <svg className="h-8 w-auto aspect-[320/470] shrink-0" viewBox="0 0 320 470" aria-hidden="true">
              <use href="#bm-full-exp" width="320" height="470" />
            </svg>
            <span className="text-sm font-bold tracking-tight uppercase text-slate-900">Bryant Melliza</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Main">
            <Link className="hover:text-blue-600 transition" to="/tech-reviews">Home</Link>
            <Link className="hover:text-blue-600 transition" to="/featured-works">Projects</Link>
            <Link className="text-blue-600 font-semibold transition" to="/experiences-education" aria-current="page">Experiences</Link>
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
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/featured-works" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
            <Link className="px-3 py-2 rounded-xl bg-blue-50 text-blue-600 font-semibold transition" to="/experiences-education" onClick={() => setMobileMenuOpen(false)}>Experiences</Link>
            <Link className="px-3 py-2 rounded-xl hover:bg-slate-100 transition" to="/certificates" onClick={() => setMobileMenuOpen(false)}>Awards</Link>
          </div>
        )}
      </header>

      {/* Page Header */}
      <div className="exp-ph" id="top">
        <i className="exp-blob b1" />
        <i className="exp-blob b2" />
        <div className="exp-w exp-ph-in">
          <div>
            <span className="exp-eyebrow exp-rise">Experience · 2022 — 2026</span>
            <h1 className="exp-rise d1">
              Professional journey &amp; <em>academic excellence.</em>
            </h1>
            <p className="exp-rise d2">
              Four software developer roles, production client deliveries, and continuous university honors.
            </p>
            <div className="exp-chips exp-rise d3">
              <span>Summa Cum Laude</span>
              <span>100% Blue Scholar</span>
              <span>BS Information Technology</span>
            </div>
          </div>

          <aside className="exp-me">
            <label
              className="exp-av"
              tabIndex={0}
              title="Click to add your photo"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarChange}
              />
              <i className="exp-ring" />
              <span className="exp-face">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Bryant Melliza" />
                ) : (
                  <svg className="exp-ic">
                    <use href="#i-us-exp" />
                  </svg>
                )}
              </span>
              <span className="exp-cam">
                <svg className="exp-ic">
                  <use href="#i-cm-exp" />
                </svg>
              </span>
            </label>
            <b>Bryant Melliza</b>
            <small>Full-Stack Developer</small>
            <span className="exp-avail">
              <i />
              Available for projects
            </span>
            <span className="exp-hint">Click the circle to preview your photo</span>
          </aside>
        </div>
      </div>

      {/* Highlights Stats Bar */}
      <div className="exp-stats" aria-label="Highlights">
        <div className="exp-si">
          <div className="exp-st">
            <span className="exp-iw">
              <svg className="exp-ic">
                <use href="#i-cl-exp" />
              </svg>
            </span>
            <b>2+ years</b>
            <span>Freelance dev experience</span>
          </div>
          <div className="exp-st">
            <span className="exp-iw">
              <svg className="exp-ic">
                <use href="#i-br-exp" />
              </svg>
            </span>
            <b>4</b>
            <span>Developer roles</span>
          </div>
          <div className="exp-st">
            <span className="exp-iw">
              <svg className="exp-ic">
                <use href="#i-gc-exp" />
              </svg>
            </span>
            <b>100%</b>
            <span>Merit Blue Scholar</span>
          </div>
          <div className="exp-st">
            <span className="exp-iw">
              <svg className="exp-ic">
                <use href="#i-tr-exp" />
              </svg>
            </span>
            <b>8+</b>
            <span>Honors &amp; competitions</span>
          </div>
        </div>
      </div>

      {/* Career Timeline */}
      <section className="exp-sec-pad" id="timeline">
        <div className="exp-w">
          <div className="exp-sh exp-rv">
            <h2>
              Career <em>timeline</em>
            </h2>
            <p>Four roles, each with the deliverables I owned and the stack I shipped with.</p>
          </div>

          <div className="exp-tl">
            {ROLES.map((r, i) => {
              const num = String(i + 1).padStart(2, "0");
              const isOpen = openRoleIdx === i;
              return (
                <div
                  key={`${r.co}-${num}`}
                  className="exp-rv"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <div
                    className={`exp-row ${isOpen ? "open" : ""}`}
                    style={
                      {
                        "--tint": r.t[0],
                        "--acc": r.t[1],
                        "--a": r.a,
                        "--b": r.b,
                      } as React.CSSProperties
                    }
                  >
                    <button
                      className="exp-rh"
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenRoleIdx((prev) => (prev === i ? null : i))}
                    >
                      <span className="exp-tile">
                        <svg className="exp-ic">
                          <use href={`#${r.ico}`} />
                        </svg>
                      </span>
                      <div>
                        <h3>{r.n}</h3>
                        <small>
                          {num} · {r.co}
                          {r.cur ? (
                            <>
                              {" "}
                              · <span className="exp-live">Current</span>
                            </>
                          ) : null}
                        </small>
                      </div>
                      <span className="exp-dt">
                        {r.d} · {r.dur}
                      </span>
                      <span className="exp-chev">
                        <svg className="exp-ic">
                          <use href="#i-cv-exp" />
                        </svg>
                      </span>
                    </button>

                    <div className="exp-rp">
                      <div>
                        <div className="exp-rpi">
                          <ul>
                            {r.p.map((bullet, j) => (
                              <li key={bullet} style={{ "--i": j } as React.CSSProperties}>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                          <div className="exp-tags">
                            {r.g.map((tech, j) => (
                              <span key={tech} style={{ "--i": j } as React.CSSProperties}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Dossier */}
      <section className="exp-band" id="education">
        <div className="exp-w">
          <div className="exp-sh exp-rv">
            <h2>
              Academic <em>dossier</em>
            </h2>
            <p>
              Degrees, scholarships, and the competitions and leadership roles earned along the way.
            </p>
          </div>

          <div className="exp-edu">
            <article className="exp-ec exp-rv">
              <div className="exp-ev">
                <span
                  className="exp-lg"
                  style={{ "--a": "#1a3f94", "--b": "#2a6df0" } as React.CSSProperties}
                >
                  NU
                </span>
                <div>
                  <small>College · 2022 — 2026</small>
                  <h3>National University — Fairview</h3>
                  <p>
                    Bachelor of Science in Information Technology
                    <br />
                    Specialization in Mobile and Internet Technologies
                  </p>
                  <div className="exp-chips">
                    <span>Summa Cum Laude</span>
                    <span>100% Blue Scholar</span>
                  </div>
                </div>
              </div>
              <div className="exp-eb">
                <h4>Honors, competitions &amp; leadership</h4>
                <div className="exp-hg">
                  {UNI_HONORS.map((h) => (
                    <div key={h.title} className={`exp-hn ${h.top ? "top" : ""}`}>
                      <span className="exp-hi">
                        <svg>
                          <use href={`#${h.ico}`} />
                        </svg>
                      </span>
                      <div>
                        <b>{h.title}</b>
                        {h.sub && <small>{h.sub}</small>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="exp-ec sec exp-rv">
              <div className="exp-ev">
                <span
                  className="exp-lg"
                  style={{ "--a": "#6d4ae0", "--b": "#a78bfa" } as React.CSSProperties}
                >
                  CN
                </span>
                <div>
                  <small>Senior high school · Graduated 2022</small>
                  <h3>Caloocan National Science &amp; Technology High School</h3>
                  <p>STEM Strand (Science, Technology, Engineering, and Mathematics)</p>
                </div>
              </div>
              <div className="exp-eb">
                <h4>High school citations</h4>
                <div className="exp-hg">
                  {HS_HONORS.map((h) => (
                    <div key={h.title} className="exp-hn">
                      <span className="exp-hi">
                        <svg>
                          <use href={`#${h.ico}`} />
                        </svg>
                      </span>
                      <div>
                        <b>{h.title}</b>
                        {h.sub && <small>{h.sub}</small>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="exp-ef">Graduated STEM with High Honors distinction.</p>
            </article>
          </div>
        </div>
      </section>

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
              <Link className="footer-brand" to="/tech-reviews" aria-label="Bryant Melliza — home">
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
    </div>
  );
}

const EXPERIENCES_CSS = `
.exp-w { width: min(1240px, 100% - 48px); margin: 0 auto; }
.exp-ic { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.exp-rise { animation: expRise .8s cubic-bezier(.2,.7,.2,1) both; }
.exp-rise.d1 { animation-delay: .1s; }
.exp-rise.d2 { animation-delay: .2s; }
.exp-rise.d3 { animation-delay: .3s; }
@keyframes expRise { from { opacity: 0; transform: translateY(16px); } }
@keyframes expPop { from { opacity: 0; transform: scale(.8); } }

.exp-ph { position: relative; overflow: hidden; padding: 128px 0 48px; background: linear-gradient(#f4f7fe, #fff); }
.exp-blob { position: absolute; border-radius: 50%; filter: blur(60px); opacity: .5; animation: expDrift 14s ease-in-out infinite alternate; pointer-events: none; }
.exp-blob.b1 { width: 380px; height: 380px; right: 6%; top: -80px; background: #93c5fd; }
.exp-blob.b2 { width: 260px; height: 260px; left: -60px; top: 120px; background: #c4b5fd; animation-delay: -5s; }
@keyframes expDrift { to { transform: translate(40px, 30px) scale(1.15); } }
.exp-ph-in { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 48px; align-items: center; }
.exp-eyebrow { display: inline-block; color: #0067f0; font-size: 12px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 14px; }
.exp-ph h1 { margin: 0; max-width: 760px; font-size: clamp(34px, 4.6vw, 56px); line-height: 1.06; letter-spacing: -.05em; font-weight: 600; text-wrap: balance; color: #09244b; }
.exp-ph h1 em { color: #0067f0; font-weight: 500; font-style: italic; }
.exp-ph p { max-width: 560px; margin: 16px 0 0; color: #55607a; font-size: 16px; line-height: 1.65; }
.exp-chips, .exp-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.exp-chips { margin-top: 20px; }
.exp-chips span, .exp-tags span { color: #0067f0; background: #eff6ff; border: 1px solid #dbeafe; border-radius: 999px; padding: 4px 12px; font-size: 12px; font-weight: 600; }

.exp-me { display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 250px; padding: 28px 32px; border-radius: 30px; background: #ffffffb8; backdrop-filter: blur(14px); border: 1px solid #e2e8f0; box-shadow: 0 24px 50px -26px #0067f066; animation: expFloat 6s ease-in-out infinite; }
@keyframes expFloat { 50% { transform: translateY(-8px); } }
.exp-av { position: relative; display: block; width: 132px; height: 132px; margin-bottom: 18px; border-radius: 50%; cursor: pointer; }
.exp-ring { position: absolute; inset: -6px; border-radius: 50%; background: conic-gradient(#0067f0, #a78bfa, #34d399, #0067f0); animation: expSpin 6s linear infinite; }
@keyframes expSpin { to { transform: rotate(360deg); } }
.exp-face { position: absolute; inset: 0; overflow: hidden; border-radius: 50%; border: 4px solid #fff; display: grid; place-items: center; background: linear-gradient(135deg, #dbeafe, #ede9fe); color: #7a98dc; transition: transform .35s; }
.exp-face img { width: 100%; height: 100%; object-fit: cover; }
.exp-face .exp-ic { width: 58px; height: 58px; }
.exp-av:hover .exp-face, .exp-av:focus-visible .exp-face { transform: scale(1.05); }
.exp-cam { position: absolute; right: 0; bottom: 2px; display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; background: #0067f0; color: #fff; border: 3px solid #fff; transition: transform .3s; }
.exp-cam .exp-ic { width: 16px; height: 16px; }
.exp-av:hover .exp-cam { transform: scale(1.15) rotate(-10deg); }
.exp-me b { font-size: 19px; letter-spacing: -.02em; }
.exp-me small { margin: 3px 0 14px; color: #55607a; font-size: 13px; }
.exp-avail { display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border-radius: 999px; background: #ecfdf5; color: #1E8E5E; font-size: 12px; font-weight: 600; }
.exp-avail i { width: 8px; height: 8px; border-radius: 50%; background: #10b981; animation: expPulse 1.8s infinite; }
@keyframes expPulse { from { box-shadow: 0 0 0 0 #10b98199; } to { box-shadow: 0 0 0 9px #10b98100; } }
.exp-hint { margin-top: 10px; font-size: 11px; color: #8999af; }
@media (max-width: 820px) { .exp-ph-in { grid-template-columns: 1fr; gap: 28px; } .exp-me { order: -1; justify-self: start; } }

.exp-stats { border-top: 1px solid #edf2f8; border-bottom: 1px solid #edf2f8; padding: 20px 24px; background: #fff; }
.exp-si { display: grid; grid-template-columns: repeat(4, 1fr); max-width: 1000px; margin: 0 auto; }
.exp-st { text-align: center; padding: 3px 16px; border-right: 1px solid #edf1f7; }
.exp-st:last-child { border: 0; }
.exp-iw { display: grid; place-items: center; width: 42px; height: 42px; margin: 0 auto 10px; border-radius: 13px; background: #eff6ff; color: #0067f0; transition: transform .35s, background .3s, color .3s; }
.exp-st:hover .exp-iw { transform: translateY(-4px) rotate(-8deg); background: #0067f0; color: #fff; }
.exp-st b { display: block; color: #0067f0; font-size: clamp(28px, 3.4vw, 40px); font-weight: 700; letter-spacing: -.06em; line-height: 1; }
.exp-st span:last-child { display: block; margin-top: 6px; color: #64748b; font-size: 11px; font-weight: 600; letter-spacing: .02em; text-transform: uppercase; }
@media (max-width: 640px) { .exp-si { grid-template-columns: 1fr 1fr; row-gap: 18px; } .exp-st:nth-child(2) { border: 0; } }

.exp-sec-pad { padding: 80px 0 0; }
.exp-sh { display: grid; grid-template-columns: 1.4fr 1fr; align-items: end; gap: 24px clamp(32px, 6vw, 96px); margin-bottom: 40px; }
.exp-sh h2 { margin: 0; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.08; letter-spacing: -.03em; font-weight: 600; }
.exp-sh h2 em { color: #0067f0; font-style: italic; font-weight: 500; }
.exp-sh p { margin: 0; justify-self: end; max-width: 44ch; color: #55607a; line-height: 1.6; font-size: 15.5px; }
@media (max-width: 760px) { .exp-sh { grid-template-columns: 1fr; gap: 12px; } .exp-sh p { justify-self: start; } }

.exp-rv { opacity: 0; transform: translateY(24px); transition: opacity .7s, transform .7s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * .08s); }
.exp-rv.in { opacity: 1; transform: none; }
.exp-tl { display: grid; gap: 14px; }
.exp-row { border: 1px solid #e2e8f0; border-radius: 24px; background: #fff; transition: transform .3s, box-shadow .3s, border-color .3s; }
.exp-row:hover { transform: translateY(-3px); box-shadow: 0 18px 40px -24px var(--acc); border-color: color-mix(in srgb, var(--acc) 40%, #e2e8f0); }
.exp-row.open { border-color: color-mix(in srgb, var(--acc) 45%, #e2e8f0); box-shadow: 0 22px 50px -28px var(--acc); }
.exp-rh { width: 100%; display: grid; grid-template-columns: 56px 1fr auto 36px; align-items: center; gap: 18px; padding: 18px 20px; background: none; border: 0; text-align: left; border-radius: 24px; cursor: pointer; }
.exp-tile { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 18px; background: var(--tint); color: var(--acc); transition: all .4s cubic-bezier(.2,.8,.2,1); }
.exp-tile .exp-ic { width: 26px; height: 26px; }
.exp-row:hover .exp-tile { transform: rotate(-8deg) scale(1.08); }
.exp-row.open .exp-tile { transform: none; color: #fff; background: linear-gradient(135deg, var(--a), var(--b)); box-shadow: 0 12px 22px -10px var(--a); }
.exp-rh h3 { margin: 0; font-size: clamp(18px, 2vw, 22px); font-weight: 650; letter-spacing: -.02em; transition: color .25s; }
.exp-row.open .exp-rh h3 { color: var(--acc); }
.exp-rh small { display: block; margin-top: 5px; color: #55607a; font-size: 13.5px; }
.exp-dt { padding: 5px 12px; border-radius: 999px; background: var(--tint); color: var(--acc); font-size: 12px; font-weight: 600; white-space: nowrap; }
.exp-chev { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: #f1f5f9; color: #64748b; transition: all .35s; }
.exp-chev .exp-ic { width: 18px; height: 18px; }
.exp-row:hover .exp-chev { background: var(--tint); color: var(--acc); }
.exp-row.open .exp-chev { background: var(--acc); color: #fff; transform: rotate(180deg); }
.exp-live { color: #1E8E5E; font-weight: 700; }
.exp-rp { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .4s cubic-bezier(.2,.8,.2,1); }
.exp-row.open .exp-rp { grid-template-rows: 1fr; }
.exp-rp > div { overflow: hidden; }
.exp-rpi { padding: 4px 24px 28px 94px; }
.exp-rpi ul { margin: 0 0 20px; padding: 0; list-style: none; display: grid; gap: 11px; max-width: 760px; }
.exp-rpi li { position: relative; padding-left: 32px; color: #3b4a66; font-size: 14.5px; line-height: 1.6; }
.exp-rpi li::before { content: "\\2713"; position: absolute; left: 0; top: 1px; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--tint); color: var(--acc); font-size: 11px; font-weight: 800; transition: transform .3s, background .3s, color .3s; }
.exp-rpi li:hover::before { transform: scale(1.25) rotate(-10deg); background: var(--acc); color: #fff; }
.exp-row.open .exp-rpi li { animation: expRise .5s both; animation-delay: calc(var(--i) * .07s + .1s); }
.exp-row .exp-tags span { color: var(--acc); background: var(--tint); border-color: transparent; transition: transform .2s; }
.exp-row .exp-tags span:hover { transform: translateY(-3px) scale(1.06); }
.exp-row.open .exp-tags span { animation: expPop .4s both; animation-delay: calc(var(--i) * .05s + .35s); }
@media (max-width: 640px) { .exp-rh { grid-template-columns: 48px 1fr 32px; gap: 6px 14px; padding: 16px; } .exp-tile { width: 48px; height: 48px; } .exp-dt { grid-column: 2; grid-row: 2; justify-self: start; } .exp-rpi { padding: 4px 16px 24px; } }

.exp-band { margin-top: 80px; padding: 80px 0 88px; background: #f4f7fe; border-top: 1px solid #dce4f2; border-bottom: 1px solid #dce4f2; }
.exp-edu { display: grid; grid-template-columns: 1.85fr 1fr; gap: 20px; }
.exp-ec { --tint: #edf5ff; --acc: #0067f0; display: flex; flex-direction: column; padding: 12px; border-radius: 26px; background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 10px 28px -12px #0f172a14; }
.exp-ev { display: flex; gap: 18px; align-items: center; padding: 24px; border-radius: 20px; background: linear-gradient(160deg, var(--tint), #fff 130%); }
.exp-ev .exp-lg { flex: none; width: 68px; height: 68px; font-size: 22px; display: grid; place-items: center; border-radius: 18px; color: #fff; font-weight: 800; background: linear-gradient(135deg, var(--a), var(--b)); }
.exp-ev small { display: block; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--acc); margin-bottom: 5px; }
.exp-ev h3 { margin: 0; font-size: clamp(20px, 2.2vw, 26px); line-height: 1.2; letter-spacing: -.025em; font-weight: 700; }
.exp-ev p { margin: 6px 0 0; color: #64748b; font-size: 13.5px; line-height: 1.5; }
.exp-eb { padding: 20px 12px 10px; }
.exp-eb h4 { margin: 0 0 14px; font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--acc); font-weight: 700; }
.exp-ev .exp-chips span { background: #fff; }
.exp-hg { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.exp-hn { display: flex; gap: 12px; align-items: flex-start; padding: 14px; border-radius: 18px; background: #fff; border: 1px solid #e2e8f0; transition: transform .25s, border-color .25s; }
.exp-hn:hover { transform: translateY(-3px); border-color: #93c5fd; }
.exp-hn.top { background: linear-gradient(160deg, #edf5ff, #fff); border-color: #cfe0f6; }
.exp-hi { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: var(--tint); color: var(--acc); transition: transform .4s, background .3s, color .3s; }
.exp-hn:hover .exp-hi { background: var(--acc); color: #fff; transform: rotate(-10deg) scale(1.12); }
.exp-hi svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.exp-hn b { display: block; font-size: 14px; line-height: 1.3; font-weight: 650; }
.exp-hn small { display: block; margin-top: 3px; font-size: 12px; line-height: 1.45; color: #55607a; }
.exp-ec.sec { --tint: #f1edff; --acc: #7b5ce6; }
.exp-ec.sec .exp-hg { grid-template-columns: 1fr; }
.exp-ec.sec .exp-hn { align-items: center; }
.exp-ef { margin: auto 12px 8px; padding: 12px 14px; border-radius: 14px; background: #f4f7fe; font-size: 12.5px; color: #55607a; }
@media (max-width: 960px) { .exp-edu { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .exp-hg { grid-template-columns: 1fr; } .exp-ev { flex-direction: column; align-items: flex-start; } }
`;
