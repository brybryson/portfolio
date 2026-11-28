import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PaletteDialog } from "@/components/layout/PaletteDialog";
import { OwleyFloatingWidget } from "@/components/ai/OwleyFloatingWidget";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="min-h-screen bg-[#06122b] text-white font-sans antialiased flex flex-col">
      {/* Midnight Atmospheric 404 Hero */}
      <main className="hero flex-1 flex items-center justify-center min-h-screen px-4 py-20">
        <div className="atmosphere" aria-hidden="true">
          <div className="stars" />
          <i className="beam b1" />
          <i className="beam b2" />
          <i className="beam b3" />
          <i className="beam b4" />
        </div>
        <div className="glow" aria-hidden="true" />

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#d6eaff] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5FBDFF] animate-pulse" />
            Error 404 · Page Not Found
          </div>

          <div className="text-[84px] sm:text-[120px] font-extrabold tracking-tight leading-none bg-gradient-to-b from-white via-[#d6eaff] to-[#5FBDFF]/60 bg-clip-text text-transparent select-none">
            404
          </div>

          <h1 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-white">
            This route doesn&apos;t exist.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-blue-100/75 max-w-md mx-auto leading-relaxed">
            The link you followed may be misspelled or moved. Jump back to my portfolio below.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <Link to="/tech-reviews" className="hero-action-primary">
              Back to Home <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/featured-works" className="hero-action-secondary">
              View Projects
            </Link>
            <Link to="/experiences-education" className="hero-action-secondary">
              Experiences &amp; Awards
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-mono">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-bold text-destructive">RUNTIME ERROR DETECTED</h1>
        <p className="mt-2 text-xs text-muted-foreground">
          {error?.message || "An unexpected error occurred during execution."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-signal px-4 py-2 text-xs font-semibold text-background transition hover:bg-signal/90"
          >
            RETRY EXECUTION
          </button>
          <Link
            to="/home"
            className="inline-flex items-center justify-center rounded-sm border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition hover:bg-surface-2"
          >
            GO HOME
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bryant Melliza — Full-Stack & AI Systems Architect" },
      {
        name: "description",
        content:
          "Portfolio of Bryant Melliza — Full-Stack Developer & AI Systems Architect engineering scalable web apps and fault-tolerant RAG automation pipelines. Based in Caloocan City, PH.",
      },
      { name: "author", content: "Bryant Melliza" },
      { property: "og:title", content: "Bryant Melliza — Full-Stack & AI Systems Architect" },
      {
        property: "og:description",
        content:
          "Engineering scalable digital solutions. React 19 · Next.js 15 · Supabase · n8n · Google Gemini AI RAG.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/images/experience/portfolio logo.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap",
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen flex flex-col bg-paper text-foreground antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const isNotFound = routerState.matches.some(
    (m) => Boolean((m as { globalNotFound?: boolean }).globalNotFound) || m.status === "notFound",
  );
  const isStandalonePage =
    isNotFound ||
    currentPath === "/services" ||
    currentPath === "/tech-reviews" ||
    currentPath === "/how-i-work" ||
    currentPath === "/featured-works" ||
    currentPath === "/experiences-education";

  useEffect(() => {
    const currentPath = window.location.pathname;
    const pagePath = currentPath === "/" ? "/home" : currentPath;

    // Telemetry webhook logging
    fetch("https://dummyaccountbry.app.n8n.cloud/webhook/fe9a0d1d-484c-4997-97b7-0fb419dc91bb", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page: pagePath,
        referrer: document.referrer,
      }),
    }).catch(() => {});

    // Keyboard shortcut for Cmd+K and /
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (isInput) return;

      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (isStandalonePage) {
    return (
      <QueryClientProvider client={queryClient}>
        <main className="w-full">
          <Outlet />
        </main>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <PaletteDialog open={paletteOpen} onOpenChange={setPaletteOpen} />
      <OwleyFloatingWidget />
    </QueryClientProvider>
  );
}
