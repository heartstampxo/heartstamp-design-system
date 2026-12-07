/**
 * Docs site only (never part of the published package): counts page views
 * and copies, so the health dashboard can show which components people and
 * AI tools take code for. One small request per event, nothing about the
 * visitor: the page, and for a copy whether it was code, an install command
 * or other text. Quiet on localhost and with Do Not Track.
 */

const ENDPOINT = "https://ds-analytics-five.vercel.app/api/docs";
const LOCAL = /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\]|.*\.local|.*\.localhost)$/;

type Kind = "code" | "install" | "text";

const currentPage = () => location.hash.slice(1).split("/")[0] || "intro";

function kindOf(text: string): Kind {
  const t = text.trim();
  if (/^(npm|pnpm|yarn|npx|bun)\s/.test(t)) return "install";
  if (t.includes("\n") || /<[A-Za-z]/.test(t) || /\bimport\s/.test(t)) return "code";
  return "text";
}

function send(e: "view" | "copy", k?: Kind) {
  const body = JSON.stringify({ e, p: currentPage().slice(0, 64), ...(k ? { k } : {}) });
  try {
    if (navigator.sendBeacon?.(ENDPOINT, body)) return;
    void fetch(ENDPOINT, { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
  } catch {
    // Tracking must never break the docs
  }
}

let started = false;

export function startDocsTracking() {
  if (started || typeof window === "undefined") return;
  started = true;
  if (LOCAL.test(location.hostname) || navigator.doNotTrack === "1") return;

  // Page views: the first page, then every hash change to a new page
  let last = currentPage();
  send("view");
  window.addEventListener("hashchange", () => {
    const page = currentPage();
    if (page === last) return;
    last = page;
    send("view");
  });

  // Copies through the copy buttons (navigator.clipboard.writeText)...
  const clipboard = navigator.clipboard;
  if (clipboard?.writeText) {
    const write = clipboard.writeText.bind(clipboard);
    clipboard.writeText = (text: string) =>
      write(text).then(() => {
        send("copy", kindOf(text));
      });
  }
  // ...and by hand or through the execCommand fallback, which fire a copy event
  document.addEventListener("copy", () => {
    const text = window.getSelection()?.toString() ?? "";
    const active = document.activeElement;
    const fromField = active instanceof HTMLTextAreaElement || active instanceof HTMLInputElement ? active.value : "";
    const copied = text || fromField;
    if (copied) send("copy", kindOf(copied));
  });
}
