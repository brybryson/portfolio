import { useState, useEffect, useRef, useId, type ReactNode } from "react";

/* ================= Content ================= */
type Tone = "mint" | "blue" | "lavender" | "violet" | "peach" | "cream";
interface Problem {
  id: string; n: string; category: string; headline: string; description: string;
  solution: string; tone: Tone; span: string; featured?: boolean; details: string[];
}
const PROBLEMS: Problem[] = [
  { id: "manual", n: "01", category: "Workflow automation", tone: "blue", span: "c7", featured: true,
    headline: "Still spending hours on tasks that could run automatically?",
    description: "Teams waste valuable time manually transferring information, managing repetitive tasks, and handling routine operations.",
    solution: "Connect your tools and automate repetitive workflows, notifications, and data processing.",
    details: ["Tool-to-tool workflows", "Automated notifications", "Data processing"] },
  { id: "operations", n: "02", category: "Custom software development", tone: "blue", span: "c5", featured: true,
    headline: "Generic tools don't always fit the way your business works.",
    description: "Off-the-shelf platforms and manual processes may not support the actual requirements of your operations.",
    solution: "Build custom web applications, management platforms, dashboards, and mobile systems around your business workflows.",
    details: ["Web applications", "Management platforms", "Dashboards", "Mobile systems"] },
  { id: "systems", n: "03", category: "System integration", tone: "lavender", span: "c4",
    headline: "Your tools work separately instead of working together.",
    description: "Disconnected applications create duplicated information, fragmented workflows, and unnecessary manual coordination.",
    solution: "Connect applications, databases, and external platforms through APIs, webhooks, and real-time integrations.",
    details: ["APIs", "Webhooks", "Real-time integrations"] },
  { id: "info", n: "04", category: "AI-powered solutions", tone: "cream", span: "c4",
    headline: "Finding the right information shouldn't take forever.",
    description: "Important information scattered across documents, records, and internal resources can be difficult to retrieve.",
    solution: "Build AI assistants, RAG-powered chatbots, and intelligent information retrieval systems.",
    details: ["AI assistants", "RAG-powered chatbots", "Information retrieval"] },
  { id: "customer", n: "05", category: "Digital experience development", tone: "peach", span: "c4",
    headline: "Your customers deserve a smoother digital experience.",
    description: "Outdated processes and inconvenient digital interactions can make it harder for customers to access your services.",
    solution: "Develop intuitive websites, mobile applications, booking platforms, and customer-facing digital experiences.",
    details: ["Websites", "Mobile applications", "Booking platforms"] },
  { id: "reliable", n: "06", category: "Backend engineering & QA", tone: "mint", span: "c12",
    headline: "Software should work reliably, not create more problems.",
    description: "Application defects, inconsistent data handling, and poorly integrated backend processes can affect system reliability.",
    solution: "Develop structured backend systems, implement access controls, and validate application functionality through software testing.",
    details: ["Structured backend systems", "Access controls", "Software testing"] },
];

/* ================= Icons (stroke, 24px grid) ================= */
const ICONS: Record<string, ReactNode> = {
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 7L2 7" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  file: <><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  db: <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0" /></>,
  cloud: <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  table: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18" /></>,
  shield: <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
  server: <><rect x="2" y="3" width="20" height="8" rx="2" /><rect x="2" y="13" width="20" height="8" rx="2" /><path d="M6 7h.01M6 17h.01" /></>,
  spark: <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />,
  swap: <path d="m17 2 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" />,
  retry: <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" />,
  lock: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  chevL: <path d="m15 18-6-6 6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};
function Ic({ n, s = 16 }: { n: string; s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[n]}
    </svg>
  );
}

/* ================= Hooks ================= */
function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const handler = () => setReduce(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduce;
}

function useInView(
  ref: React.RefObject<HTMLElement | null>,
  { amount = 0.2 }: { amount?: number } = {}
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: amount }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, amount]);
  return inView;
}

/** Steps through `durations` (ms per step) while active. Reduced motion → final state. */
function useStep(durations: number[], active: boolean) {
  const reduce = useReducedMotion();
  const [s, set] = useState(0);
  useEffect(() => {
    if (!active || reduce) return;
    const t = setTimeout(() => set((v) => (v + 1) % durations.length), durations[s]);
    return () => clearTimeout(t);
  }, [s, active, reduce]); // eslint-disable-line
  return [reduce ? durations.length - 1 : s, set] as const;
}
function useEvery(ms: number, fn: () => void, active: boolean) {
  const ref = useRef(fn); ref.current = fn;
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => ref.current(), ms);
    return () => clearInterval(id);
  }, [ms, active]);
}
function useCount(target: number) {
  const [v, set] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now(), s = from.current; let raf = 0;
    const f = (now: number) => {
      const k = Math.min(1, (now - start) / 600);
      const val = Math.round(s + (target - s) * (1 - Math.pow(1 - k, 3)));
      from.current = val; set(val);
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

/* ================= 01 Workflow (single line) ================= */
const WF = [
  { i: "zap", t: "Form submitted", sub: "Trigger", c: "#3184E8", bg: "#EDF5FF" },
  { i: "cpu", t: "Process data", sub: "Format & save", c: "#6D4AE0", bg: "#F1EDFF" },
  { i: "mail", t: "Email sent", sub: "Notification", c: "#D9742B", bg: "#FFF1E8" },
];
function WorkflowVisual({ active }: { active: boolean }) {
  const [s, setS] = useStep([800, 1000, 800, 1000, 800, 2600], active);
  return (
    <div className="pi-vis wfv">
      <div className="wf">
        {WF.map((n, k) => {
          const state = s > k * 2 ? "done" : s === k * 2 ? "on" : "";
          const wire = s > k * 2 + 1 ? "done" : s === k * 2 + 1 ? "run" : "";
          return (
            <FragmentWrap key={n.t}>
              <button type="button" className={`node ${state}`} onClick={() => setS(k * 2)} aria-label={`${n.t}: ${n.sub}. Click to replay from here.`}>
                <b className="ic big" style={{ background: n.bg, color: n.c }}><Ic n={n.i} s={22} /></b>
                <span className="nt">{n.t}</span>
                <small>{n.sub}</small>
              </button>
              {k < 2 && <span className={`wire ${wire}`} aria-hidden="true"><i className="pk" /></span>}
            </FragmentWrap>
          );
        })}
      </div>
      <div className={`ok ${s === 5 ? "show" : ""}`}><Ic n="check" s={14} /> Workflow completed</div>
    </div>
  );
}
function FragmentWrap({ children }: { children: ReactNode }) { return <>{children}</>; }

/* ================= 02 Dashboard ================= */
const TABS = ["Overview", "Active", "Pending"];
const SEEDS = [[42, 58, 50, 72, 64, 86, 70, 90], [30, 44, 62, 48, 70, 56, 78, 66], [70, 54, 60, 38, 46, 30, 40, 26]];
const RECORDS = [["Order #1042", "New"], ["Client profile", "Updated"], ["Invoice draft", "Saved"], ["Booking request", "New"]];
function DashboardVisual({ active }: { active: boolean }) {
  const [sel, setSel] = useState(0);
  const [bars, setBars] = useState(SEEDS[0]);
  const [kp, setKp] = useState([248, 36, 12]);
  const [rot, setRot] = useState(0);
  const [hold, setHold] = useState(0);
  useEffect(() => { setBars(SEEDS[sel]); }, [sel]);
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setSel((v) => (v + 1) % 3), 4800);
    return () => clearTimeout(t);
  }, [sel, active, hold]);
  useEvery(1500, () => setBars((b) => b.map((v) => Math.max(22, Math.min(96, v + Math.random() * 26 - 13)))), active);
  useEvery(2300, () => setKp((k) => [k[0] + 1 + Math.floor(Math.random() * 3), Math.max(20, k[1] + (Math.random() > .5 ? 1 : -1)), Math.max(4, k[2] + (Math.random() > .5 ? 1 : -1))]), active);
  useEvery(2800, () => setRot((r) => r + 1), active);
  const c0 = useCount(kp[0]), c1 = useCount(kp[1]), c2 = useCount(kp[2]);
  const vals = [c0, c1, c2];
  return (
    <div className="pi-vis dash">
      <div className="kpis" role="tablist" aria-label="Dashboard view">
        {TABS.map((t, i) => (
          <button key={t} role="tab" aria-selected={sel === i} className={`kpi ${sel === i ? "on" : ""}`} onClick={() => { setSel(i); setHold((h) => h + 1); }}>
            <small>{t}</small><b>{vals[i]}</b>
          </button>
        ))}
      </div>
      <div className="dash-row">
        <div className="panel chart" aria-hidden="true">
          {bars.map((h, i) => <span key={i} className="bar" style={{ height: `${h}%` }} data-v={Math.round(h)} />)}
        </div>
        <div className="panel recent" aria-hidden="true">
          {[0, 1, 2].map((i) => {
            const r = RECORDS[(rot + i) % RECORDS.length];
            return <div key={rot + i} className={i === 0 ? "rec fresh" : "rec"}><Ic n="file" s={13} /><span>{r[0]}</span><em>{r[1]}</em></div>;
          })}
        </div>
      </div>
    </div>
  );
}

/* ================= 03 Integration hub ================= */
const HUB = [
  { i: "db", l: "Database", x: 76, y: 28 }, { i: "mail", l: "Email", x: 224, y: 28 },
  { i: "cloud", l: "API", x: 36, y: 90 }, { i: "card", l: "Payments", x: 264, y: 90 },
  { i: "table", l: "Sheets", x: 76, y: 152 }, { i: "calendar", l: "Calendar", x: 224, y: 152 },
];
function IntegrationVisual({ active }: { active: boolean }) {
  const [hov, setHov] = useState<number | null>(null);
  const [step] = useStep([1200, 1200, 1200, 1200, 1200, 1200], active);
  const lit = hov ?? step;
  return (
    <div className="pi-vis hub">
      <svg viewBox="0 0 300 180" className="hub-svg" aria-hidden="true">
        <circle cx="150" cy="90" r="34" className="ring r1" /><circle cx="150" cy="90" r="34" className="ring r2" />
        {HUB.map((h, k) => {
          const d = k % 2 ? `M150 90 L${h.x} ${h.y}` : `M${h.x} ${h.y} L150 90`;
          return (
            <g key={h.l}>
              <path d={`M150 90 L${h.x} ${h.y}`} className={`hl ${lit === k ? "hot" : ""}`} />
              <circle r={lit === k ? 3.4 : 2.4} className={`pkt ${lit === k ? "hot" : ""}`}>
                <animateMotion path={d} dur={lit === k ? "1s" : "2.4s"} begin={`${k * 0.4}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="hub-core"><Ic n="swap" s={22} /></div>
      {HUB.map((h, k) => (
        <button key={h.l} type="button" className={`hub-app ${lit === k ? "hot" : ""}`}
          style={{ left: `${h.x / 3}%`, top: `${h.y / 1.8}%` }}
          onMouseEnter={() => setHov(k)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(k)} onBlur={() => setHov(null)}
          aria-label={`${h.l}: connected`}>
          <Ic n={h.i} s={13} /><span>{h.l}</span>
        </button>
      ))}
    </div>
  );
}

/* ================= 04 AI conversation ================= */
function useTyped(text: string, stage: number, step: number, speed: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (step < stage) { setN(0); return; }
    if (step > stage) { setN(text.length); return; }
    setN(0);
    const id = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), speed);
    return () => clearInterval(id);
  }, [step]); // eslint-disable-line
  return text.slice(0, n);
}
const Q = "Where is the latest supplier contract?";
const A = "Found it. It was updated this month, and the sources are linked below.";
function AIVisual({ active }: { active: boolean }) {
  const [s, setS] = useStep([900, 2500, 1800, 2400, 1600, 4500], active);
  const q = useTyped(Q, 1, s, 55);
  const sent = q.length === Q.length && s >= 1;
  return (
    <button type="button" className="pi-vis chat" onClick={() => setS(0)} aria-label="AI assistant conversation preview. Click to replay.">
      <div className={`b user ${q.length > 0 ? "show" : ""} ${sent ? "sent" : ""}`}>{q}{s === 1 && !sent && <i className="caret" />}</div>
      <div className={`b ai ${s >= 2 ? "show" : ""} ${s >= 3 ? "full" : ""}`}>
        {s === 2 ? <span className="typing"><u /><u /><u /></span> : <span>{s >= 3 ? A : ""}</span>}
      </div>
      <div className="refs">
        <span className={`ref ${s >= 4 ? "show" : ""}`}><Ic n="file" s={14} /> Contract.pdf</span>
        <span className={`ref ${s >= 5 ? "show" : ""}`}><Ic n="file" s={14} /> Supplier notes</span>
      </div>
    </button>
  );
}

/* ================= 05 Booking (landscape, Mon–Fri) ================= */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const TIMES = ["9:00", "10:30", "11:30", "1:00", "2:30", "4:00"];
const OFF = [[1], [3], [0, 4], [2], [5]];
const PICK = [2, 0, 1, 4, 3];
function MobileVisual({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [day, setDay] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);
  useEffect(() => {
    setSel(null); setBooked(false);
    if (!active || reduce) return;
    const a = setTimeout(() => setSel(PICK[day]), 1000);
    const b = setTimeout(() => setBooked(true), 1900);
    const c = setTimeout(() => setDay((d) => (d + 1) % 5), 4200);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, [day, active, reduce]);
  return (
    <div className="pi-vis bk">
      <div className="bk-h">
        <span>Book a consultation</span>
        <em className="chip">Mon – Fri</em>
      </div>
      <div className="days" role="tablist" aria-label="Day of the week">
        {DAYS.map((d, i) => (
          <button key={d} role="tab" aria-selected={day === i} className={day === i ? "on" : ""} onClick={() => setDay(i)}>{d}</button>
        ))}
      </div>
      <div className="slots">
        {TIMES.map((t, i) => (
          <button key={t} disabled={OFF[day].includes(i)} className={sel === i ? "on" : ""} onClick={() => { setSel(i); setBooked(false); }}>{t}</button>
        ))}
      </div>
      <div className="bk-f">
        <span className="sum">{sel !== null ? <>{DAYS[day]} · {TIMES[sel]}<small>{booked ? "Confirmed" : "Selected"}</small></> : "Pick a time"}</span>
        <div className={`cta ${booked ? "done" : ""}`}>{booked ? <><Ic n="check" s={14} /> Booked</> : "Confirm booking"}</div>
      </div>
    </div>
  );
}

/* ================= 06 System monitor ================= */
const SERVICES = [["server", "API", "200 OK"], ["db", "Database", "Connected"], ["lock", "Access control", "Enforced"]];
const TESTS = ["Unit tests", "API contract", "Access rules", "Data validation"];
function MonitorVisual({ active }: { active: boolean }) {
  const [s, setS] = useStep([600, 1000, 1000, 1000, 1000, 3200], active);
  return (
    <div className="pi-vis mon">
      <div className="panel svc">
        <h4>System health</h4>
        {SERVICES.map(([i, n, st]) => (
          <div key={n} className="svc-row">
            <b className="ic mint"><Ic n={i} s={14} /></b>
            <span>{n}<small><i className="live" />{st}</small></span>
            <svg className="hb" viewBox="0 0 60 16" aria-hidden="true"><path pathLength="100" d="M0 8h14l3-6 4 12 3-6h36" /></svg>
          </div>
        ))}
      </div>
      <div className="panel tests">
        <h4>Test suite
          <button type="button" onClick={() => setS(0)} aria-label="Run tests again"><Ic n="retry" s={13} /></button>
        </h4>
        {TESTS.map((t, k) => {
          const st = s > k + 1 ? "pass" : s === k + 1 ? "run" : "";
          return <div key={t} className={`t ${st}`}><i>{st === "pass" ? <Ic n="check" s={11} /> : null}</i>{t}</div>;
        })}
        <div className="bar-p"><i style={{ width: `${Math.min(100, (s / 5) * 100)}%` }} /></div>
        <div className={`pass-b ${s === 5 ? "show" : ""}`}><Ic n="shield" s={13} /> All checks passed</div>
      </div>
    </div>
  );
}

const VISUALS: Record<string, (p: { active: boolean }) => ReactNode> = {
  manual: WorkflowVisual, operations: DashboardVisual, systems: IntegrationVisual,
  info: AIVisual, customer: MobileVisual, reliable: MonitorVisual,
};

/* ================= Card ================= */
function ProblemCard({ p, index }: { p: Problem; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { amount: 0.2 });
  const panelId = useId();
  const Visual = VISUALS[p.id];
  return (
    <article
      ref={ref}
      style={{
        transitionDelay: `${(p.featured ? 0 : 0.12) + index * 0.06}s`,
      }}
      className={`pi-card ${p.span} t-${p.tone} ${p.featured ? "feat" : ""} ${p.id === "reliable" ? "wide" : ""} ${active ? "pi-pop" : ""}`}
      aria-labelledby={`${panelId}-h`}
    >
      <div className="pi-visual"><Visual active={active} /></div>
      <div className="pi-body">
        <div className="pi-meta"><span className="pi-n">{p.n}</span><span className="pi-cat">{p.category}</span></div>
        <h3 id={`${panelId}-h`}>{p.headline}</h3>
        <div className="pi-sol"><small>How I help</small><p>{p.solution}</p></div>
      </div>
    </article>
  );
}

/* ================= Section ================= */
export default function ProblemsISolve() {
  return (
    <section id="problems" className="pi-section" aria-labelledby="pi-title">
      <style>{CSS}</style>
      <div className="pi-glow" aria-hidden="true" />
      <div className="pi-wrap">
        <header className="pi-head">
          <p className="pi-eyebrow">
            <span>What I Help Businesses Overcome</span>
          </p>
          <h2 id="pi-title">
            Every Business Challenge Deserves a <em>Smarter Solution.</em>
          </h2>
          <p className="pi-sub">
            I help businesses eliminate operational bottlenecks through practical, custom-built digital solutions.
          </p>
        </header>
        <div className="pi-grid">{PROBLEMS.map((p, i) => <ProblemCard key={p.id} p={p} index={i} />)}</div>
        <div className="pi-next">
          <h3>From Challenges to Capabilities.</h3>
          <p>Explore production systems and AI architectures built to solve real operational bottlenecks.</p>
          <a href="#projects" className="pi-cta">
            Explore Featured Work <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================= Styles ================= */
const CSS = `
.pi-section{--ink:#09244b;--mute:#64748b;--blue:#0067f0;--line:#e2e8f0;--ok:#10b981;position:relative;background:linear-gradient(180deg,#ffffff 0%,#f8faff 40%,#ffffff 100%);color:var(--ink);padding:88px 20px 96px;font-family:inherit;overflow:hidden}
.pi-section *{box-sizing:border-box}.pi-section button{font:inherit;color:inherit}
.pi-glow{position:absolute;inset:0 0 auto 0;height:420px;background:radial-gradient(ellipse 70% 60% at 50% 0%,rgba(0,103,240,0.06),transparent 70%);pointer-events:none}
.pi-wrap{position:relative;max-width:1200px;margin:0 auto}
.pi-head{text-align:center;max-width:760px;margin:0 auto 56px}
.pi-eyebrow{margin:0 0 16px;display:inline-flex;align-items:center;gap:8px;padding:4px 14px;border-radius:999px;background:rgba(0,103,240,0.07);border:1px solid rgba(0,103,240,0.18);color:#0067f0;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase}
.pi-head h2{margin:0 0 16px;font-size:clamp(34px,4.8vw,54px);line-height:1.08;letter-spacing:-0.045em;font-weight:600;color:#09244b}
.pi-head h2 em{font-style:italic;font-weight:500;color:#0067f0;letter-spacing:-0.05em;display:inline-block}
.pi-sub{margin:0 auto;color:#475569;font-size:clamp(15px,1.5vw,17px);line-height:1.65;max-width:680px}
.pi-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:20px}
.c7{grid-column:span 7}.c5{grid-column:span 5}.c4{grid-column:span 4}.c12{grid-column:span 12}
.pi-card{--tint:#edf5ff;--acc:#0067f0;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line);border-radius:26px;padding:12px;box-shadow:0 1px 3px rgba(15,23,42,0.04),0 10px 28px -12px rgba(15,23,42,0.08);opacity:0;transform:translateY(32px) scale(0.96);transition:opacity .65s cubic-bezier(.16,1,.3,1),transform .65s cubic-bezier(.34,1.4,.64,1),box-shadow .25s ease,border-color .25s ease}
.t-mint{--tint:#EAF8F1;--acc:#2FB67C}.t-blue{--tint:#EDF5FF;--acc:#0067f0}.t-lavender{--tint:#F1EDFF;--acc:#7B5CE6}.t-violet{--tint:#F1EDFF;--acc:#6D4AE0}.t-peach{--tint:#FFF1E8;--acc:#E8833A}.t-cream{--tint:#FFF5D1;--acc:#D9A21B}
.pi-card.pi-pop{opacity:1;transform:translateY(0) scale(1)}
.pi-card.pi-pop:hover,.pi-card.pi-pop:focus-within{transform:translateY(-5px) scale(1.008);border-color:color-mix(in srgb,var(--acc) 35%,var(--line));box-shadow:0 4px 12px rgba(15,23,42,0.05),0 22px 44px -16px rgba(0,103,240,0.18)}
.pi-visual{background:radial-gradient(rgba(23,32,51,.07) 1px,transparent 1.2px) 0 0/14px 14px,linear-gradient(160deg,var(--tint),#fff 130%);border-radius:20px;padding:20px 16px;min-height:210px;display:grid;place-items:center;overflow:hidden}
.feat .pi-visual{min-height:260px}
.pi-vis{width:100%;max-width:440px;transition:transform .3s}
.pi-card:hover .pi-vis,.pi-card:focus-within .pi-vis{transform:scale(1.03)}
.pi-body{padding:20px 14px 10px;display:flex;flex-direction:column;flex:1}
.pi-meta{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:12px}
.pi-n{font-weight:700;color:var(--acc);background:var(--tint);border-radius:999px;padding:3px 10px;transition:background .25s}
.pi-card:hover .pi-n{background:color-mix(in srgb,var(--acc) 18%,#fff)}
.pi-cat{color:var(--mute);font-weight:600}
.pi-body h3{margin:0 0 16px;font-size:clamp(19px,2vw,23px);line-height:1.25;letter-spacing:-.015em;font-weight:700}
.feat h3{font-size:clamp(21px,2.4vw,27px)}
.pi-desc{margin:0 0 16px;color:var(--mute);font-size:15px;line-height:1.6}
.pi-sol{border-left:3px solid var(--acc);padding:2px 0 2px 14px;margin-top:auto;margin-bottom:.5rem}
.pi-sol small{display:block;font-size:12px;font-weight:700;color:var(--acc);margin-bottom:4px}
.pi-sol p{margin:0;font-size:15px;line-height:1.55}
.pi-more{margin-top:auto;align-self:flex-start;background:none;border:1px solid var(--line);border-radius:999px;padding:8px 16px;font-size:14px;font-weight:600;cursor:pointer;transition:background .2s}
.pi-more:hover{background:var(--tint)}
.pi-section :focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.pi-details{margin-top:14px}.pi-details ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px}
.pi-details li{background:var(--tint);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600}
.wide{flex-direction:row}.wide .pi-visual{flex:0 0 52%;order:2}.wide .pi-body{flex:1;justify-content:center}
.panel{background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px 12px;box-shadow:0 6px 16px -10px rgba(23,32,51,.2);font-size:12px}
.ic{display:grid;place-items:center;width:30px;height:30px;border-radius:9px;flex:none}.ic.mint{background:#EAF8F1;color:#1E8E5E}

/* 01 workflow */
.wfv{max-width:34rem}
.wf{display:flex;align-items:center;padding:.5rem 0}
.node{position:relative;display:flex;flex-direction:column;align-items:center;gap:.4rem;background:#fff;border:1px solid var(--line);border-radius:1.25rem;padding:1.1rem 1rem;min-width:6.5rem;flex:0 0 auto;text-align:center;cursor:pointer;box-shadow:0 .5rem 1.25rem -.75rem rgba(23,32,51,.25);transition:border-color .3s,box-shadow .3s,transform .3s}
.node .nt{font-size:.8125rem;font-weight:700;line-height:1.2}
.node small{font-size:.6875rem;color:var(--mute);font-weight:500}
.ic.big{width:2.75rem;height:2.75rem;border-radius:.9rem;margin-bottom:.2rem}
.node.on{border-color:var(--blue);box-shadow:0 0 0 .3rem rgba(49,132,232,.16);transform:translateY(-.2rem)}
.node.done{border-color:#CFE0F8}
.tick{position:absolute;top:-.4rem;right:-.4rem;width:1.1rem;height:1.1rem;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center}
.wire{position:relative;flex:1 1 2.5rem;min-width:1.25rem;height:2px;background:repeating-linear-gradient(90deg,#BCD3F3 0 5px,transparent 5px 10px);animation:pi-dash .7s linear infinite}
.wire.run,.wire.done{background:repeating-linear-gradient(90deg,#3184E8 0 5px,transparent 5px 10px)}
@keyframes pi-dash{to{background-position:10px 0}}
.pk{position:absolute;top:-.19rem;left:0;width:.5rem;height:.5rem;border-radius:50%;background:var(--blue);box-shadow:0 0 0 .25rem rgba(49,132,232,.2);opacity:0}
.wire.run .pk{animation:pi-pk 1s linear forwards}
@keyframes pi-pk{0%{left:0;opacity:1}100%{left:calc(100% - .5rem);opacity:1}}
.ok{display:flex;align-items:center;gap:.4rem;margin:1.1rem auto 0;width:max-content;background:#fff;border:1px solid #CFE0F8;color:#2A6FCB;border-radius:999px;padding:.4rem .9rem;font-size:.75rem;font-weight:600;opacity:0;transform:translateY(.4rem);transition:.4s}
.ok.show{opacity:1;transform:none}

/* 02 dashboard */
.dash{display:grid;gap:10px}.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.kpi{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 10px;text-align:left;cursor:pointer;transition:.25s}
.kpi small{display:block;color:var(--mute);font-size:11px}.kpi b{font-size:20px;font-variant-numeric:tabular-nums}
.kpi.on{border-color:var(--blue);box-shadow:0 0 0 3px rgba(49,132,232,.15)}.kpi.on small{color:var(--blue)}
.dash-row{display:grid;grid-template-columns:1.2fr 1fr;gap:10px}
.chart{display:flex;align-items:flex-end;gap:6px;height:112px;padding-top:22px}
.bar{position:relative;flex:1;background:linear-gradient(#3184E8,#A9CCF7);border-radius:5px 5px 2px 2px;transition:height .8s cubic-bezier(.3,.8,.3,1)}
.chart:hover .bar{opacity:.55}.chart .bar:hover{opacity:1}
.bar:hover::after{content:attr(data-v);position:absolute;top:-20px;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;border-radius:6px;padding:1px 6px;font-size:10px}
.recent{display:grid;align-content:center;gap:2px}
.rec{display:flex;align-items:center;gap:6px;padding:5px 4px;border-radius:8px;color:var(--mute);animation:pi-in .4s}
.rec span{flex:1;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rec em{font-style:normal;font-size:10px;background:#EDF5FF;color:var(--blue);border-radius:6px;padding:1px 6px}
.rec.fresh{background:#F5F9FF}
@keyframes pi-in{from{opacity:0;transform:translateX(8px)}}

/* 03 hub */
.hub{position:relative;aspect-ratio:5/3;max-width:380px}
.hub-svg{position:absolute;inset:0;width:100%;height:100%}
.hl{fill:none}.hub-svg .hl{stroke:#CBBDF7;stroke-width:1.4;stroke-dasharray:4 4;animation:pi-sdash 1s linear infinite}
.hub-svg .hl.hot{stroke:#7B5CE6;stroke-width:2}
@keyframes pi-sdash{to{stroke-dashoffset:-8}}
.pkt{fill:#7B5CE6;opacity:.85}.pkt.hot{opacity:1}
.ring{fill:none;stroke:#7B5CE6;stroke-width:1;opacity:0;transform-origin:150px 90px;animation:pi-ring 3s ease-out infinite}.ring.r2{animation-delay:1.5s}
@keyframes pi-ring{0%{opacity:.5;transform:scale(.8)}100%{opacity:0;transform:scale(1.9)}}
.hub-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:52px;height:52px;border-radius:18px;background:linear-gradient(135deg,#8B6CF0,#6D4AE0);color:#fff;display:grid;place-items:center;box-shadow:0 10px 24px -8px rgba(109,74,224,.6),0 0 0 7px rgba(123,92,230,.14)}
.hub-core svg{animation:pi-spin 6s linear infinite}@keyframes pi-spin{to{transform:rotate(360deg)}}
.hub-app{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:.1rem;width:3.3rem;padding:.32rem 0 .22rem;background:#fff;border:1px solid var(--line);border-radius:.8rem;color:#6D4AE0;font-size:.42rem;font-weight:600;line-height:1.1;cursor:pointer;box-shadow:0 .4rem .9rem -.5rem rgba(23,32,51,.3);transition:.25s}
.hub-app span{color:var(--mute);font-size:.38rem;letter-spacing:0.01em}.hub-app.hot{border-color:#7B5CE6;box-shadow:0 0 0 .25rem rgba(123,92,230,.16),0 .6rem 1.1rem -.5rem rgba(23,32,51,.3);transform:translate(-50%,-56%)}

/* 04 chat (cream) */
.chat{display:flex;flex-direction:column;gap:.8rem;background:none;border:0;padding:0;text-align:left;cursor:pointer;font-size:.8125rem;min-height:12.5rem;width:100%}
.b{max-width:88%;padding:.6rem .9rem;border-radius:1.1rem;line-height:1.5;opacity:0;transform:translateY(.7rem) scale(.97);transition:opacity .5s,transform .5s}
.b.show{opacity:1;transform:none}
.b.user{align-self:flex-end;background:linear-gradient(135deg,#FFD95A,#F5C531);color:#3B2E00;font-weight:500;border-bottom-right-radius:.25rem;transform-origin:right bottom;box-shadow:0 .4rem 1rem -.6rem rgba(120,90,0,.45)}
.b.user.sent{animation:pi-sent .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes pi-sent{0%{transform:scale(.96)}60%{transform:scale(1.04)}100%{transform:scale(1)}}
.b.ai{align-self:flex-start;background:#fff;border:1px solid #F0E4B8;border-bottom-left-radius:.25rem;box-shadow:0 .4rem 1rem -.6rem rgba(120,90,0,.35);transform-origin:left bottom}
.b.ai.full{animation:pi-sent .45s cubic-bezier(.3,1.6,.5,1)}
.caret{display:inline-block;width:.12rem;height:1em;background:currentColor;margin-left:.12rem;vertical-align:-.15em;animation:pi-caret .8s steps(1) infinite}
@keyframes pi-caret{50%{opacity:0}}
.typing{display:flex;gap:.3rem;padding:.3rem .1rem}.typing u{width:.45rem;height:.45rem;border-radius:50%;background:#C99A12;opacity:.45;animation:pi-bounce 1.1s infinite}.typing u:nth-child(2){animation-delay:.18s}.typing u:nth-child(3){animation-delay:.36s}
@keyframes pi-bounce{40%{transform:translateY(-.25rem);opacity:1}}
.refs{display:flex;gap:.5rem;flex-wrap:wrap}
.ref{display:flex;align-items:center;gap:.35rem;background:#fff;border:1px solid #F0DDA0;color:#8A6606;border-radius:.7rem;padding:.4rem .7rem;font-size:.75rem;font-weight:600;opacity:0;transform:translateX(-.6rem);transition:opacity .6s,transform .6s}.ref.show{opacity:1;transform:none}

/* 05 booking (peach + blue, landscape) */
.t-peach .pi-visual{background:radial-gradient(rgba(23,32,51,.06) 1px,transparent 1.2px) 0 0/14px 14px,linear-gradient(165deg,#FFF1E8,#FFE6D6 130%)}
.bk{max-width:27rem;background:#fff;border:1px solid #F5E4D8;border-radius:1.25rem;padding:1rem;display:grid;gap:.85rem;box-shadow:0 1.25rem 2rem -1.25rem rgba(150,80,30,.3)}
.bk-h{display:flex;align-items:center;gap:.65rem;font-weight:700;font-size:.875rem}
.bk-h span{flex:1;min-width:0}.bk-h small{display:flex;align-items:center;gap:.25rem;font-weight:500;color:var(--mute);font-size:.7rem}
.ic.peach{background:#FFE9DA;color:#D9672A;width:2.25rem;height:2.25rem;border-radius:.75rem}
.chip{font-style:normal;font-size:.65rem;font-weight:700;color:#C2631F;background:#FFF1E8;border-radius:999px;padding:.25rem .65rem;white-space:nowrap}
.days{display:grid;grid-template-columns:repeat(5,1fr);gap:.35rem}
.days button,.slots button{border:1px solid #EEF1F6;background:#F8FAFC;border-radius:.7rem;padding:.55rem 0;cursor:pointer;font-size:.72rem;font-weight:600;color:var(--ink);transition:.3s}
.days button:hover:not(.on),.slots button:hover:not(:disabled):not(.on){background:#EDF5FF}
.days button.on{background:#0067f0;border-color:#0067f0;color:#fff;box-shadow:0 .4rem .9rem -.45rem rgba(0,103,240,.8)}
.slots{display:grid;grid-template-columns:repeat(6,1fr);gap:.35rem}.slots button{padding:.5rem 0;font-size:.68rem}
.slots button.on{background:#EDF5FF;border-color:#0067f0;color:#0067f0}
.slots button:disabled{color:#B7C0CC;text-decoration:line-through;cursor:not-allowed;background:#fff}
.bk-f{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding-top:.75rem;border-top:1px solid #F1F3F7}
.sum{font-weight:700;font-size:.8rem;line-height:1.25}.sum small{display:block;font-weight:500;color:var(--mute);font-size:.68rem}
.cta{display:flex;justify-content:center;align-items:center;gap:.35rem;background:#0067f0;color:#fff;padding:.6rem 1.1rem;border-radius:.8rem;font-weight:700;font-size:.75rem;white-space:nowrap;box-shadow:0 .5rem 1rem -.5rem rgba(0,103,240,.8);transition:background .4s}.cta.done{background:#0052cc}
@media (max-width:420px){.slots{grid-template-columns:repeat(3,1fr)}.bk-f{flex-direction:column;align-items:stretch}.cta{width:100%}}

/* 06 monitor */
.mon{display:grid;gap:.75rem;grid-template-columns:1.1fr 1fr;max-width:none}
.panel h4{margin:0 0 .5rem;display:flex;justify-content:space-between;align-items:center;font-size:.75rem;font-weight:700}
.panel h4 button{background:#F5F7FA;border:0;border-radius:.5rem;width:1.5rem;height:1.5rem;display:grid;place-items:center;cursor:pointer}
.svc-row{display:flex;align-items:center;gap:.55rem;padding:.4rem 0;border-top:1px solid var(--line)}
.svc-row span{flex:1;font-weight:600}.svc-row small{display:flex;align-items:center;gap:.3rem;color:#1E8E5E;font-weight:500;font-size:.66rem}
.live{display:inline-block;width:.45rem;height:.45rem;border-radius:50%;background:var(--ok)}
.hb{width:3.4rem;height:1rem;fill:none;stroke:var(--ok);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.hb path{stroke-dasharray:30 70;animation:pi-hb 1.8s linear infinite}@keyframes pi-hb{from{stroke-dashoffset:0}to{stroke-dashoffset:-100}}
.t{display:flex;align-items:center;gap:.5rem;padding:.25rem 0;color:var(--mute);transition:color .3s}
.t i{width:1rem;height:1rem;border-radius:50%;border:1.5px solid #D5DBE5;display:grid;place-items:center;transition:.3s}
.t.run{color:var(--ink)}.t.run i{border-color:#7B5CE6 #D5DBE5 #D5DBE5;animation:pi-spin .7s linear infinite}
.t.pass{color:var(--ink)}.t.pass i{background:var(--ok);border-color:var(--ok);color:#fff}
.bar-p{height:.25rem;border-radius:.25rem;background:#F1F3F7;margin:.5rem 0;overflow:hidden}.bar-p i{display:block;height:100%;background:var(--ok);transition:width .6s}
.pass-b{display:flex;align-items:center;gap:.3rem;justify-content:center;background:#EAF8F1;color:#1E8E5E;border-radius:.5rem;padding:.3rem;font-weight:600;opacity:0;transform:translateY(.25rem);transition:.4s}.pass-b.show{opacity:1;transform:none}

.pi-next{margin:72px auto 0;max-width:680px;text-align:center}
.pi-next h3{margin:0 0 10px;font-size:clamp(24px,3.5vw,34px);letter-spacing:-.03em;font-weight:700;color:#09244b}
.pi-next p{margin:0 0 24px;color:#64748b;line-height:1.65;font-size:15px}
.pi-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#09244b;color:#fff;text-decoration:none;font-weight:600;font-size:12px;letter-spacing:0.02em;padding:12px 24px;border-radius:999px;box-shadow:0 8px 24px rgba(9,36,75,0.18);transition:transform .2s ease,box-shadow .2s ease,background .2s ease}
.pi-cta:hover{transform:translateY(-2px);background:#0067f0;box-shadow:0 12px 28px rgba(0,103,240,0.28)}
@media (max-width:1023px){.pi-grid{grid-template-columns:repeat(2,1fr)}.c7,.c5,.c4{grid-column:span 1}.c12,.feat{grid-column:span 2}.wide{flex-direction:column}.wide .pi-visual{order:0}}
@media (max-width:640px){.pi-section{padding-inline:16px}.pi-grid{grid-template-columns:1fr}.c7,.c5,.c4,.c12,.feat{grid-column:span 1}.pi-card{border-radius:24px}.node{min-width:0;flex:1 1 0;padding:.8rem .3rem}.node small{display:none}.node .nt{font-size:.72rem}.wf .wire{flex-basis:.8rem;min-width:.6rem}.mon{grid-template-columns:1fr}.pi-visual{padding:16px 10px}}
@media (prefers-reduced-motion:reduce){.pi-section *,.pi-section *::before{animation:none!important;transition:none!important}.pi-card{opacity:1!important;transform:none!important}}
`;
