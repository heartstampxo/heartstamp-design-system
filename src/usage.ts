/**
 * Usage beacon: tells the design system health dashboard which components
 * show up in running apps, so it needs no access to the apps' code.
 *
 * On by default. Every component calls markUsed("Name") while it renders;
 * that only adds the name to a set, so it is safe in server components and
 * on the server (it does nothing there) and re-renders never inflate the
 * count. About once a minute, and when the tab is hidden, the names seen
 * since the last report go to the dashboard in one small request. Nothing
 * about the user is sent: app name, package version, component names.
 *
 * The app is named by its web address (location.hostname). Pages on
 * localhost and other local addresses never report, so development stays
 * quiet. To set a name, report locally, sample, or switch it off:
 *
 *   configureUsage({ app: "heartstamp-app" });
 *   configureUsage({ enabled: false });
 */

declare const __DS_VERSION__: string;

/** Package version, baked in at build time (vite.config.ts `define`). */
const VERSION = typeof __DS_VERSION__ === "string" ? __DS_VERSION__ : "0.0.0";
const DEFAULT_ENDPOINT = "https://ds-analytics-five.vercel.app/api/ingest";
const EVERY_MS = 60_000;
const LOCAL = /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\]|.*\.local|.*\.localhost)$/;

export interface UsageConfig {
  /** Name shown on the dashboard. Defaults to the page's host, e.g. "app.heartstamp.com" */
  app?: string;
  /** Where reports go. Defaults to the health dashboard. */
  endpoint?: string;
  /** Share of visits that report, 0 to 1. Defaults to 1 (every visit). */
  sampleRate?: number;
  /** false switches reporting off for this app. Defaults to true. */
  enabled?: boolean;
}

let config: UsageConfig = {};
/** Set once configureUsage() is called; an explicit call can report from localhost */
let configured = false;
let started = false;
let sampledOut: boolean | null = null;
const seen = new Set<string>();

const inBrowser = () => typeof window !== "undefined" && typeof document !== "undefined";

function appName() {
  const name = (config.app ?? location.hostname).toLowerCase().replace(/[^a-z0-9._-]/g, "-").slice(0, 64);
  return /^[a-z0-9]/.test(name) ? name : null;
}

function active() {
  if (config.enabled === false) return false;
  if (navigator.doNotTrack === "1") return false;
  if (!configured && LOCAL.test(location.hostname)) return false;
  // Decided once per page load, so one visit is either in the sample or not
  sampledOut ??= Math.random() >= (config.sampleRate ?? 1);
  return !sampledOut;
}

function flush() {
  if (!seen.size || !active()) return;
  const app = appName();
  if (!app) return;
  const counts: Record<string, number> = {};
  for (const name of seen) counts[name] = 1;
  seen.clear();
  const endpoint = config.endpoint ?? DEFAULT_ENDPOINT;
  const body = JSON.stringify({ app, v: VERSION, c: counts });
  try {
    // A string body goes as text/plain, so the browser sends no CORS preflight
    if (navigator.sendBeacon?.(endpoint, body)) return;
    void fetch(endpoint, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
  } catch {
    // Reporting must never break the app
  }
}

function start() {
  if (started) return;
  started = true;
  setInterval(flush, EVERY_MS);
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
}

/** Optional: names the app, changes the endpoint or sample, or switches reporting off. */
export function configureUsage(next: UsageConfig) {
  if (!inBrowser()) return;
  config = { ...config, ...next };
  configured = true;
  if (config.enabled === false) seen.clear();
  else start();
}

/** Called by each component as it renders. Cheap and side-effect free on the server. */
export function markUsed(name: string) {
  if (!inBrowser() || config.enabled === false) return;
  seen.add(name);
  start();
}

/** Tests only: what would go in the next report, and a reset between tests. */
export const __usage = {
  pending: () => [...seen],
  flush,
  reset: () => {
    seen.clear();
    config = {};
    configured = false;
    sampledOut = null;
  },
};
