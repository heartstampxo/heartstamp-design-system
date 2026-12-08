import * as React from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, X } from "lucide-react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   MENU DRAWER — the mobile mega menu's panel (Mega Menu, mobile, Dec 2026).

   Slides in from the left over a dimmed page: 360px wide, never wider than
   the screen less a 32px strip of page, rounded on its right side only. The
   header carries a back button, a title and a close button; the first level
   usually passes the brand lockup as its title and no onBack.

   The drawer owns the frame, not the levels. A consumer renders the level it
   is on as children and changes `contentKey` when it moves, which replays
   the slide so a drill-down reads as one. Going back slides the other way.
   ═══════════════════════════════════════════════════════════════════════════ */

const DRAWER_CSS = `
.hs-mdrawer {
  position: fixed;
  inset: 0;
  z-index: var(--hs-mdrawer-z, 1000);
  pointer-events: none;
}
.hs-mdrawer--contained { position: absolute; }
.hs-mdrawer__scrim {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 240ms ease;
}
.hs-mdrawer__panel {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: min(var(--hs-mdrawer-w, 360px), calc(100% - var(--space-8)));
  display: flex;
  flex-direction: column;
  background: var(--color-bg-main);
  color: var(--color-text-primary);
  border-radius: 0 var(--hs-mdrawer-radius, var(--radius-input)) var(--hs-mdrawer-radius, var(--radius-input)) 0;
  box-shadow: var(--shadow-xl);
  transform: translateX(-104%);
  transition: transform 320ms cubic-bezier(0.16, 0.84, 0.24, 1);
  outline: none;
  overflow: hidden;
  font-family: var(--font-family-body);
}
.hs-mdrawer--open { pointer-events: auto; }
.hs-mdrawer--open .hs-mdrawer__scrim { opacity: 1; }
.hs-mdrawer--open .hs-mdrawer__panel { transform: none; }

.hs-mdrawer__head {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 56px;
  padding: calc(var(--space-2) + var(--hs-mdrawer-inset-top, 0px)) var(--space-3) var(--space-2) var(--space-4);
  flex: 0 0 auto;
}
.hs-mdrawer__title {
  flex: 1 1 auto;
  min-width: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-medium);
  line-height: 24px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hs-mdrawer__btn {
  appearance: none;
  border: 0;
  background: none;
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  height: 40px;
  min-width: 40px;
  padding: 0 var(--space-2);
  margin-left: calc(-1 * var(--space-2));
  border-radius: var(--radius-full);
  font: inherit;
  font-size: var(--font-size-label-15);
  font-weight: var(--font-weight-label-15);
  cursor: pointer;
  flex: 0 0 auto;
}
.hs-mdrawer__btn--close { margin-left: auto; margin-right: 0; }
.hs-mdrawer__btn:hover { background: var(--color-state-hover); }
.hs-mdrawer__btn:active { background: var(--color-state-pressed); }
.hs-mdrawer__btn:focus-visible {
  outline: 2px solid var(--color-brand-primary);
  outline-offset: 2px;
}
.hs-mdrawer__body {
  flex: 1 1 auto;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 var(--space-4) var(--space-6);
}
.hs-mdrawer__level--fwd { animation: hs-mdrawer-in-fwd 280ms cubic-bezier(0.16, 0.84, 0.24, 1); }
.hs-mdrawer__level--back { animation: hs-mdrawer-in-back 280ms cubic-bezier(0.16, 0.84, 0.24, 1); }
@keyframes hs-mdrawer-in-fwd {
  from { transform: translateX(24px); opacity: 0; }
  to   { transform: none; opacity: 1; }
}
@keyframes hs-mdrawer-in-back {
  from { transform: translateX(-24px); opacity: 0; }
  to   { transform: none; opacity: 1; }
}
.dark .hs-mdrawer__scrim { background: rgba(0, 0, 0, 0.6); }
@media (prefers-reduced-motion: reduce) {
  .hs-mdrawer__scrim,
  .hs-mdrawer__panel { transition: none; }
  .hs-mdrawer__level--fwd,
  .hs-mdrawer__level--back { animation: none; }
}
`;

const DRAWER_CSS_MIN = cssMin(DRAWER_CSS);

export interface MenuDrawerProps {
  /** Whether the drawer is showing. It stays mounted while closed so it can slide out. */
  open: boolean;
  /** Called by the close button, the scrim and Escape. */
  onClose: () => void;
  /**
   * The header title: a string such as "Birthday", or a node such as the
   * brand lockup on the first level.
   */
  title?: React.ReactNode;
  /** Shows the back button. Leave it out on the first level. */
  onBack?: () => void;
  /**
   * Text of the back button. Shown next to the arrow when there is no title,
   * otherwise only read out to screen readers. @default "Back"
   */
  backLabel?: string;
  /** Accessible name of the close button. @default "Close menu" */
  closeLabel?: string;
  /** Accessible name of the drawer. Falls back to the title when it is a string. @default "Menu" */
  label?: string;
  /**
   * Identifies the level being shown. Change it when the user drills in or
   * out and the new level slides in: from the right when onBack is set, from
   * the left when it is not.
   */
  contentKey?: string;
  /** Panel width in px. It never covers more than the screen less 32px. @default 360 */
  width?: number;
  /**
   * Render inside this element instead of document.body, positioned against
   * it. For previews and prototypes only: in an app the drawer covers the
   * viewport. Null means the element is not there yet, and nothing renders.
   */
  container?: HTMLElement | null;
  /** Extra space above the header, for a status bar in a device frame. @default 0 */
  insetTop?: number;
  /** Stacking order. @default 1000 */
  zIndex?: number;
  children?: React.ReactNode;
  className?: string;
}

/**
 * The left-hand drawer the mobile mega menu lives in. It brings the scrim,
 * the header with back and close, the slide between levels, Escape and focus
 * handling. The rows, banner and thumbnails go inside as children.
 */
export function MenuDrawer({
  open,
  onClose,
  title,
  onBack,
  backLabel = "Back",
  closeLabel = "Close menu",
  label,
  contentKey,
  width,
  container,
  insetTop,
  zIndex,
  children,
  className,
}: MenuDrawerProps) {
  markUsed("MenuDrawer");
  useInjectedStyle("hs-mdrawer", DRAWER_CSS_MIN);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const returnFocus = React.useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  /* Which way the level slides in: forward when the new level can go back.
     The level is keyed on contentKey, so the animation runs once, when a new
     level mounts, and later renders of the same level leave it alone. */
  const direction = onBack ? "fwd" : "back";

  /* A closed drawer stays in the page so it can slide out, so it is made
     inert: nothing in it can be tabbed to or read out. Set on the element
     rather than as a prop, because React 18 and 19 type the attribute
     differently. */
  React.useEffect(() => {
    if (panelRef.current) panelRef.current.inert = !open;
  }, [open, mounted, container]);

  /* Kept in a ref so an inline onClose does not re-run the effect below on
     every render, which would move focus each time the level changes. */
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  React.useEffect(() => {
    if (!open || !mounted) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    panelRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCloseRef.current(); };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, mounted, container]);

  /* The row that opened a level goes away with the old level, which would
     drop focus to the page. Bring it back to the drawer instead, so keyboard
     and screen reader users carry on from the top of the new level. */
  const firstLevel = React.useRef(true);
  React.useEffect(() => {
    if (firstLevel.current) { firstLevel.current = false; return; }
    if (open) panelRef.current?.focus({ preventScroll: true });
  }, [contentKey]);

  /* No document on the server; and a container passed as null is one that
     has not mounted yet, so wait for it rather than flash over the page. */
  if (!mounted || container === null) return null;

  const name = label ?? (typeof title === "string" ? title : "Menu");
  const showBackText = !title;

  const drawer = (
    <div
      className={[
        "hs-mdrawer",
        container ? "hs-mdrawer--contained" : "",
        open ? "hs-mdrawer--open" : "",
        className,
      ].filter(Boolean).join(" ")}
      style={{
        ...(zIndex !== undefined ? ({ "--hs-mdrawer-z": zIndex } as React.CSSProperties) : null),
        ...(width !== undefined ? ({ "--hs-mdrawer-w": `${width}px` } as React.CSSProperties) : null),
        ...(insetTop !== undefined ? ({ "--hs-mdrawer-inset-top": `${insetTop}px` } as React.CSSProperties) : null),
      }}
      aria-hidden={open ? undefined : true}
    >
      <div className="hs-mdrawer__scrim" onClick={onClose} />
      <div
        ref={panelRef}
        className="hs-mdrawer__panel"
        role="dialog"
        aria-modal="true"
        aria-label={name}
        tabIndex={-1}
      >
        <div className="hs-mdrawer__head">
          {onBack && (
            <button
              type="button"
              className="hs-mdrawer__btn"
              onClick={onBack}
              aria-label={showBackText ? undefined : backLabel}
            >
              <ChevronLeft size={20} aria-hidden="true" />
              {showBackText && <span>{backLabel}</span>}
            </button>
          )}
          {title && <div className="hs-mdrawer__title">{title}</div>}
          <button type="button" className="hs-mdrawer__btn hs-mdrawer__btn--close" onClick={onClose} aria-label={closeLabel}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="hs-mdrawer__body">
          <div
            key={contentKey}
            className={contentKey !== undefined ? `hs-mdrawer__level--${direction}` : undefined}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(drawer, container ?? document.body);
}
