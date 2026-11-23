import { useEffect, useRef, type RefObject } from "react";
import { ChevronDown } from "lucide-react";

const SERVICES = [
  { title: "Full-Stack Web Development", icon: "/images/services/laptop_3d.png" },
  { title: "Mobile Application Development", icon: "/images/services/mobile_phone_3d.png" },
  { title: "AI-Powered Solutions", icon: "/images/services/robot_3d.png" },
  { title: "Business Workflow Automation", icon: "/images/services/gear_3d.png" },
  { title: "Backend & System Integration", icon: "/images/services/electric_plug_3d.png" },
  { title: "Software Testing & Quality Assurance", icon: "/images/services/test_tube_3d.png" },
] as const;

/** Row (counted from the box opening) where a card sits fully in focus — right above the box. */
const FOCUS_ROW = 1;
/** Scroll units: the last card ends parked in the focus row. */
const U_MAX = SERVICES.length - 1 + FOCUS_ROW;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
/** Eases each step so cards settle briefly in every row while scrolling. */
const dwell = (u: number) => {
  const base = Math.floor(u);
  const f = u - base;
  return base + 0.3 * f + 0.7 * smooth(f);
};

/* ---------- Box geometry: a tiny 3D model projected into the 600x340 SVG ---------- */
type P3 = readonly [number, number, number];
const BW = 235; // half width
const BH = 180; // height (front rim sits at y=BH)
const BD = 160; // depth
const FLAP = BD / 2; // front & back flaps meet in the middle
const SIDE = 60; // side flap width
const DEG = Math.PI / 180;
const FRONT_OPEN = 250 * DEG; // folds over and hangs down the front
const BACK_OPEN = 112 * DEG; // leans back behind the cards
const SIDE_OPEN = 172 * DEG; // swings out to lie almost flat

const proj = ([x, y, z]: P3) => {
  const s = 1 - z * 0.0009;
  return [300 + x * s, 340 - y * s - z * 0.42] as const;
};
const pts = (...ps: P3[]) =>
  ps
    .map((q) => {
      const [x, y] = proj(q);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
const norm = (x: number, y: number, z: number) => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l] as const;
};
const VIEW = norm(0, 0.42, -1);
const LIGHT = norm(-0.3, 0.9, -0.55);
/** Lambert shading of whichever face of a flap is facing the viewer. */
const tone = (n: P3) => {
  const facing = n[0] * VIEW[0] + n[1] * VIEW[1] + n[2] * VIEW[2] < 0 ? -1 : 1;
  const l = (n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]) * facing;
  const pct = Math.round(clamp(0.3 + 0.7 * l) * 100);
  return `color-mix(in oklab, var(--box-lit) ${pct}%, var(--box-dim))`;
};

const frontFlap = (t: number) => {
  const y = BH + FLAP * Math.sin(t);
  const z = FLAP * Math.cos(t);
  return {
    points: pts([-BW, BH, 0], [BW, BH, 0], [BW, y, z], [-BW, y, z]),
    fill: tone([0, Math.cos(t), -Math.sin(t)]),
  };
};
const backFlap = (t: number) => {
  const y = BH + FLAP * Math.sin(t);
  const z = BD - FLAP * Math.cos(t);
  return {
    points: pts([-BW, BH, BD], [BW, BH, BD], [BW, y, z], [-BW, y, z]),
    fill: tone([0, Math.cos(t), Math.sin(t)]),
  };
};
const sideFlap = (t: number, sign: 1 | -1) => {
  const hx = sign * BW;
  const x = sign * (BW - SIDE * Math.cos(t));
  const y = BH + SIDE * Math.sin(t);
  return {
    points: pts([hx, BH, 6], [hx, BH, BD - 6], [x, y, BD - 6], [x, y, 6]),
    fill: tone([sign * Math.sin(t), Math.cos(t), 0]),
  };
};

const CLOSED = { front: frontFlap(0), back: backFlap(0), left: sideFlap(0, -1), right: sideFlap(0, 1) };

const [FL_X, RIM_Y] = proj([-BW, BH, 0]);
const [FR_X] = proj([BW, BH, 0]);
const [BL_X, BACK_Y] = proj([-BW, BH, BD]);
const [BR_X] = proj([BW, BH, BD]);
/** Where cards rise out: the front rim, as a fraction of the box height. */
const RIM_FRAC = RIM_Y / 340;
const INNER_BACK = `${BL_X},${BACK_Y} ${BR_X},${BACK_Y} ${BR_X},${RIM_Y} ${BL_X},${RIM_Y}`;
const INNER_LEFT = `${BL_X},${BACK_Y} ${FL_X},${RIM_Y} ${BL_X},${RIM_Y}`;
const INNER_RIGHT = `${BR_X},${BACK_Y} ${FR_X},${RIM_Y} ${BR_X},${RIM_Y}`;

type FlapRef = RefObject<SVGPolygonElement | null>;
const paint = (ref: FlapRef, f: { points: string; fill: string }) => {
  const el = ref.current;
  if (!el) return;
  el.setAttribute("points", f.points);
  el.style.fill = f.fill;
};

export function ServicesBox() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const guidesRef = useRef<HTMLDivElement>(null);
  const guideTopRef = useRef<HTMLDivElement>(null);
  const guideBottomRef = useRef<HTMLDivElement>(null);
  const ghostLRef = useRef<HTMLDivElement>(null);
  const ghostRRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<SVGPolygonElement>(null);
  const frontShadowRef = useRef<SVGPolygonElement>(null);
  const backRef = useRef<SVGPolygonElement>(null);
  const sideLRef = useRef<SVGPolygonElement>(null);
  const sideRRef = useRef<SVGPolygonElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const box = boxRef.current;
    if (!track || !stage || !box) return;

    let L = { lineY: 0, ch: 76, step: 100, fadeStart: 4.4 };
    let raf = 0;

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const bh = box.clientHeight;
      const lineY = box.offsetTop + bh * RIM_FRAC;
      const ch = clamp(H * 0.1, 64, 82);
      const gap = clamp(H * 0.028, 14, 24);
      const step = ch + gap;
      const cardW = Math.min(W * 0.8, 410);
      cardRefs.current.forEach((c) => {
        if (!c) return;
        c.style.height = `${ch}px`;
        c.style.width = `${cardW}px`;
      });

      const focusTop = lineY - FOCUS_ROW * step;
      // Cards stay crisp until they near the top edge of the panel, then fade away.
      const rowsAbove = (focusTop - 24) / step;
      L = { lineY, ch, step, fadeStart: FOCUS_ROW + Math.max(0.5, rowsAbove - 1.3) };
      if (guideTopRef.current) guideTopRef.current.style.top = `${focusTop - gap / 2}px`;
      if (guideBottomRef.current) guideBottomRef.current.style.top = `${focusTop + ch + gap / 2}px`;

      const ghostW = (W - cardW) / 2 - 14 + 28;
      [ghostLRef.current, ghostRRef.current].forEach((g, i) => {
        if (!g) return;
        g.style.display = ghostW < 56 ? "none" : "flex";
        g.style.top = `${focusTop}px`;
        g.style.height = `${ch}px`;
        g.style.width = `${ghostW}px`;
        g.style.left = i === 0 ? "-28px" : `${W - ghostW + 28}px`;
      });
    };

    const update = () => {
      raf = 0;
      const max = Math.max(1, track.offsetHeight - window.innerHeight);
      const p = clamp(-track.getBoundingClientRect().top / max);

      // 1) Open the box: front flap folds over the front, back flap leans back,
      //    then the side flaps swing out.
      const open = smooth(p / 0.1);
      const tf = smooth(open / 0.6) * FRONT_OPEN;
      const tb = smooth((open - 0.1) / 0.6) * BACK_OPEN;
      const ts = smooth((open - 0.4) / 0.6) * SIDE_OPEN;
      const front = frontFlap(tf);
      paint(frontRef, front);
      paint(backRef, backFlap(tb));
      paint(sideLRef, sideFlap(ts, -1));
      paint(sideRRef, sideFlap(ts, 1));
      const sh = frontShadowRef.current;
      if (sh) {
        sh.setAttribute("points", front.points);
        sh.style.opacity = (smooth((tf - 200 * DEG) / (40 * DEG)) * 0.35).toFixed(3);
      }

      if (hintRef.current) {
        const h = clamp(p / 0.06);
        hintRef.current.style.opacity = String(1 - h);
        hintRef.current.style.transform = `translateY(${(-h * 24).toFixed(1)}px)`;
      }
      if (guidesRef.current) guidesRef.current.style.opacity = String(smooth((p - 0.07) / 0.06));

      // 2) Cards rise out of the box one by one.
      const u = dwell(clamp((p - 0.1) / 0.84) * U_MAX);
      cardRefs.current.forEach((c, i) => {
        if (!c) return;
        const k = u - i;
        if (k <= 0) {
          c.style.opacity = "0";
          return;
        }
        const top = L.lineY - k * L.step;
        const fadeIn = smooth(k / 0.8);
        const fadeOut = 1 - smooth((k - L.fadeStart) / 1.6);
        const focus = 1 - Math.min(Math.abs(k - FOCUS_ROW), 1.5) * 0.025;
        const scale = (0.94 + 0.06 * fadeIn) * focus;
        c.style.opacity = (fadeIn * fadeOut).toFixed(3);
        c.style.transform = `translate(-50%, ${top.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      });
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.scrollTo(0, 0);

    const ro = new ResizeObserver(() => {
      layout();
      update();
    });
    ro.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    layout();
    update();

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={trackRef} className="relative w-full" style={{ height: "560vh" }} aria-label="Services">
      <div className="sticky top-0 flex h-screen min-h-[100dvh] w-full items-center justify-center px-4 py-4">
        <div
          ref={stageRef}
          className="svc-stage relative h-full max-h-[780px] w-full max-w-[560px] overflow-hidden rounded-[2rem]"
        >
          <i className="svc-orb" style={{ width: 44, height: 44, right: "10%", top: "9%" }} />
          <i
            className="svc-orb"
            style={{ width: 20, height: 20, left: "14%", top: "22%", animationDelay: "-2s" }}
          />
          <i
            className="svc-orb"
            style={{ width: 10, height: 10, left: "6%", top: "38%", animationDelay: "-4s" }}
          />
          <i
            className="svc-orb"
            style={{ width: 12, height: 12, right: "4%", top: "30%", animationDelay: "-1s" }}
          />
          <i
            className="svc-orb"
            style={{ width: 22, height: 22, right: "18%", top: "58%", animationDelay: "-3s" }}
          />
          <i
            className="svc-orb"
            style={{ width: 46, height: 46, left: "9%", top: "48%", animationDelay: "-5s" }}
          />

          <div ref={guidesRef} className="absolute inset-0" style={{ opacity: 0 }} aria-hidden>
            <div ref={guideTopRef} className="svc-guide" />
            <div ref={guideBottomRef} className="svc-guide" />
            <div ref={ghostLRef} className="svc-ghost items-end">
              <i style={{ width: "38%" }} />
              <i style={{ width: "78%" }} />
            </div>
            <div ref={ghostRRef} className="svc-ghost items-start">
              <i style={{ width: "42%" }} />
              <i style={{ width: "80%" }} />
            </div>
          </div>

          <div
            ref={hintRef}
            className="pointer-events-none absolute inset-x-0 top-[13%] z-10 px-6 text-center"
          >
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              What I build
            </h2>
            <p className="mt-3 text-base font-semibold text-muted-foreground">
              Scroll to open the box
            </p>
            <ChevronDown className="svc-scroll-cue mx-auto mt-4 text-muted-foreground" size={22} />
          </div>

          {/* Back of the box: inside walls + side flaps, drawn behind the cards */}
          <div
            ref={boxRef}
            className="absolute bottom-0 left-1/2 w-[118%] -translate-x-1/2 sm:w-full"
            style={{ aspectRatio: "600 / 340" }}
            aria-hidden
          >
            <svg viewBox="0 0 600 340" className="absolute inset-0 h-full w-full overflow-visible">
              <defs>
                <linearGradient id="svc-inner" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--box-inner)" }} />
                  <stop offset="1" style={{ stopColor: "var(--box-inner-shade)" }} />
                </linearGradient>
              </defs>
              <polygon points={INNER_BACK} fill="url(#svc-inner)" />
              <polygon points={INNER_LEFT} style={{ fill: "var(--box-inner-shade)" }} />
              <polygon points={INNER_RIGHT} style={{ fill: "var(--box-inner-shade)" }} />
              <polygon ref={sideLRef} className="svc-flap" points={CLOSED.left.points} />
              <polygon ref={sideRRef} className="svc-flap" points={CLOSED.right.points} />
              <polygon ref={backRef} className="svc-flap" points={CLOSED.back.points} />
            </svg>
          </div>

          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="svc-card z-20"
            >
              <div className="svc-tile">
                <img src={s.icon} alt="" width={64} height={64} loading="eager" />
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-extrabold leading-tight tracking-tight text-foreground sm:text-lg">
                  {s.title}
                </h3>
                <p className="mt-1 text-[13px] font-semibold text-muted-foreground sm:text-sm">
                  Service {String(i + 1).padStart(2, "0")}
                </p>
              </div>
            </div>
          ))}

          {/* Front of the box: drawn above the cards so they rise out of it */}
          <div
            className="pointer-events-none absolute bottom-0 left-1/2 z-30 w-[118%] -translate-x-1/2 sm:w-full"
            style={{ aspectRatio: "600 / 340" }}
            aria-hidden
          >
            <svg viewBox="0 0 600 340" className="absolute inset-0 h-full w-full overflow-visible">
              <defs>
                <linearGradient id="svc-body" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--box-body-top)" }} />
                  <stop offset="1" style={{ stopColor: "var(--box-body-bottom)" }} />
                </linearGradient>
              </defs>
              <rect
                x={FL_X}
                y={RIM_Y}
                width={FR_X - FL_X}
                height={340 - RIM_Y}
                fill="url(#svc-body)"
              />
              <line
                x1={FL_X}
                y1={RIM_Y + 0.75}
                x2={FR_X}
                y2={RIM_Y + 0.75}
                style={{ stroke: "var(--tile)", strokeWidth: 1.5 }}
              />
              <polygon
                ref={frontShadowRef}
                points={CLOSED.front.points}
                transform="translate(0,8)"
                style={{ fill: "var(--box-cast)", opacity: 0, filter: "blur(4px)" }}
              />
              <polygon ref={frontRef} className="svc-flap" points={CLOSED.front.points} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
