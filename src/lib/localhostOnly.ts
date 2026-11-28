import { notFound } from "@tanstack/react-router";

/**
 * Restricts legacy routes to localhost / local development only.
 * On public production deployments (e.g. Vercel), throws 404 Not Found.
 */
export function requireLocalhostOnly() {
  if (import.meta.env.DEV) return;

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host === "::1") {
      return;
    }
  }

  throw notFound();
}
