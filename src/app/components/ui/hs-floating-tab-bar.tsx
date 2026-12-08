import * as React from "react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   FLOATING TAB BAR — the mobile bottom navigation, as in the iOS handoff
   ("New Floating Nav bar without the Stampy").

   A frosted pill as wide as its tabs, centred and floating 12px above the
   bottom of the screen and its safe area. Each tab is a 48px disc: a 20px
   glyph over an 8px label. The current tab is the inverse, a filled ink disc
   with a 24px glyph and no label.

   `hidden` slides it away, for the foot of a page where it would cover the
   footer. `floating={false}` takes it out of fixed positioning, for previews.
   ═══════════════════════════════════════════════════════════════════════════ */

const BAR_CSS = `
.hs-ftabs {
  --hs-ftabs-bg: rgba(255, 255, 255, 0.6);
  box-sizing: border-box;
  display: flex;
  width: max-content;
  height: 64px;
  margin-inline: auto;
  padding: var(--space-2);
  gap: var(--space-7);
  justify-content: center;
  align-items: center;
  border-radius: var(--space-8);
  background: var(--hs-ftabs-bg);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  backdrop-filter: blur(18px) saturate(1.4);
  box-shadow: var(--shadow-md);
  transition: transform 900ms cubic-bezier(0.16, 0.84, 0.24, 1), opacity 620ms ease-out;
}
.dark .hs-ftabs {
  --hs-ftabs-bg: rgba(36, 36, 35, 0.72);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.55);
}
.hs-ftabs--floating {
  /* Clear of the screen edges. Only when floating: in a shrink-to-fit parent
     the cap would squeeze the tabs instead. */
  max-width: calc(100% - var(--space-10));
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(var(--space-3) + env(safe-area-inset-bottom, 0px));
  z-index: var(--hs-ftabs-z, 40);
}
.hs-ftabs--hidden {
  transform: translateY(calc(100% + var(--space-8)));
  opacity: 0;
  pointer-events: none;
}

.hs-ftab {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-0-5);
  width: 48px;
  height: 48px;
  flex: 0 0 auto;
  margin: 0;
  padding: var(--space-2);
  border: 0;
  border-radius: var(--radius-full);
  background: none;
  color: var(--color-text-secondary);
  text-decoration: none;
  font-family: var(--font-family-body);
  font-size: 8px;
  line-height: 12px;
  font-weight: var(--font-weight-semibold);
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.hs-ftab svg { width: 20px; height: 20px; flex: 0 0 auto; }
@media (hover: hover) {
  .hs-ftab:hover { color: var(--color-text-primary); }
}
.hs-ftab:active { background: var(--color-state-pressed); }
.hs-ftab:focus-visible {
  outline: 2px solid var(--color-brand-primary);
  outline-offset: 2px;
}
.hs-ftab[aria-current="page"] {
  background: var(--color-brand-secondary);
  color: var(--color-bg-main);
  gap: 0;
  padding: 0;
}
.hs-ftab[aria-current="page"] svg { width: 24px; height: 24px; }
.hs-ftab[aria-current="page"] .hs-ftab__label { display: none; }
@media (prefers-reduced-motion: reduce) {
  .hs-ftabs { transition: none; }
}
`;

const BAR_CSS_MIN = cssMin(BAR_CSS);

/* ── The handoff's four glyphs ────────────────────────────────────────────── */

export type FloatingTabIconName = "forYou" | "discover" | "creation" | "profile";

/* Copied from the handoff's SVGs (MnavHome, MnavDiscover, MnavCreation,
   MnavProfile). Home is drawn on a 24px box at a 2px stroke, the others on a
   20px box at 1.5px, which is how the handoff ships them. */
const ICONS: Record<FloatingTabIconName, { box: number; stroke: number; body: React.ReactNode }> = {
  forYou: {
    box: 24,
    stroke: 2,
    body: (
      <>
        <path d="M3 11.9896V14.5C3 17.7998 3 19.4497 4.02513 20.4749C5.05025 21.5 6.70017 21.5 10 21.5H14C17.2998 21.5 18.9497 21.5 19.9749 20.4749C21 19.4497 21 17.7998 21 14.5V11.9896C21 10.3083 21 9.46773 20.6441 8.74005C20.2882 8.01237 19.6247 7.49628 18.2976 6.46411L16.2976 4.90855C14.2331 3.30285 13.2009 2.5 12 2.5C10.7991 2.5 9.76689 3.30285 7.70242 4.90855L5.70241 6.46411C4.37533 7.49628 3.71179 8.01237 3.3559 8.74005C3 9.46773 3 10.3083 3 11.9896Z" />
        <path d="M15 17C14.2005 17.6224 13.1502 18 12 18C10.8497 18 9.79953 17.6224 9 17" />
      </>
    ),
  },
  discover: {
    box: 20,
    stroke: 1.5,
    body: (
      <>
        <path d="M18.3337 10.0013C18.3337 5.39893 14.6027 1.66797 10.0003 1.66797C5.39795 1.66797 1.66699 5.39893 1.66699 10.0013C1.66699 14.6036 5.39795 18.3346 10.0003 18.3346C14.6027 18.3346 18.3337 14.6036 18.3337 10.0013Z" />
        <path d="M10.3342 6.91367L12.7674 6.10257C13.5059 5.8564 13.8753 5.73331 14.0702 5.92823C14.2651 6.12316 14.142 6.49242 13.8958 7.23096L13.0847 9.6642C12.6652 10.9227 12.4554 11.5519 12.0042 12.0032C11.5529 12.4544 10.9237 12.6642 9.66518 13.0837L7.23193 13.8948C6.4934 14.141 6.12413 14.2641 5.92921 14.0692C5.73428 13.8743 5.85738 13.5049 6.10355 12.7664L6.91464 10.3332C7.33414 9.0747 7.54389 8.44545 7.99515 7.99417C8.44643 7.54292 9.07568 7.33317 10.3342 6.91367Z" />
        <path d="M10.1045 10.0013H10.0003M10.2087 10.0013C10.2087 10.1164 10.1154 10.2096 10.0003 10.2096C9.88524 10.2096 9.79199 10.1164 9.79199 10.0013C9.79199 9.88622 9.88524 9.79297 10.0003 9.79297C10.1154 9.79297 10.2087 9.88622 10.2087 10.0013Z" />
      </>
    ),
  },
  creation: {
    box: 20,
    stroke: 1.5,
    body: (
      <>
        <path d="M18.3337 10.0013C18.3337 5.39893 14.6027 1.66797 10.0003 1.66797C5.39795 1.66797 1.66699 5.39893 1.66699 10.0013C1.66699 14.6036 5.39795 18.3346 10.0003 18.3346C10.7017 18.3346 11.667 18.4316 11.667 17.5013C11.667 16.9938 11.403 16.6023 11.1408 16.2133C10.7572 15.6442 10.3772 15.0807 10.8337 14.168C11.3892 13.0569 12.3152 13.0569 13.7349 13.0569C14.4448 13.0569 15.2782 13.0569 16.2503 12.918C18.0012 12.6679 18.3337 11.5916 18.3337 10.0013Z" />
        <path d="M7.91699 8.33203C8.60735 8.33203 9.16699 7.77239 9.16699 7.08203C9.16699 6.39168 8.60735 5.83203 7.91699 5.83203C7.22664 5.83203 6.66699 6.39168 6.66699 7.08203C6.66699 7.77239 7.22664 8.33203 7.91699 8.33203Z" />
        <path d="M13.75 9.16797C14.4404 9.16797 15 8.60832 15 7.91797C15 7.22761 14.4404 6.66797 13.75 6.66797C13.0596 6.66797 12.5 7.22761 12.5 7.91797C12.5 8.60832 13.0596 9.16797 13.75 9.16797Z" />
        <path d="M5.9375 12.5013H5.83333M6.04167 12.5013C6.04167 12.6164 5.94839 12.7096 5.83333 12.7096C5.71827 12.7096 5.625 12.6164 5.625 12.5013C5.625 12.3862 5.71827 12.293 5.83333 12.293C5.94839 12.293 6.04167 12.3862 6.04167 12.5013Z" />
      </>
    ),
  },
  profile: {
    box: 20,
    stroke: 1.5,
    /* The handoff masks the figure to a 20px circle, which only trims the
       shoulders; a clip on the same circle does that without a mask id that
       could collide when the icon renders more than once. */
    body: (
      <g style={{ clipPath: "circle(10px at 10px 10px)" }}>
        <path d="M7.35156 10.7305C6.61719 9.99609 6.25 9.11328 6.25 8.08203C6.25 7.05078 6.61719 6.16797 7.35156 5.43359C8.08594 4.69922 8.96875 4.33203 10 4.33203C11.0312 4.33203 11.9141 4.69922 12.6484 5.43359C13.3828 6.16797 13.75 7.05078 13.75 8.08203C13.75 9.11328 13.3828 9.99609 12.6484 10.7305C11.9141 11.4648 11.0312 11.832 10 11.832C8.96875 11.832 8.08594 11.4648 7.35156 10.7305ZM2.5 20.9987V16.707C2.5 16.1758 2.63672 15.6875 2.91016 15.2422C3.18359 14.7969 3.54687 14.457 4 14.2227C4.96875 13.7383 5.95312 13.375 6.95312 13.1328C7.95312 12.8906 8.96875 12.7695 10 12.7695C11.0312 12.7695 12.0469 12.8906 13.0469 13.1328C14.0469 13.375 15.0313 13.7383 16 14.2227C16.4531 14.457 16.8164 14.7969 17.0898 15.2422C17.3633 15.6875 17.5 16.1758 17.5 16.707V20.9987H2.5Z" />
      </g>
    ),
  },
};

export interface FloatingTabIconProps {
  /** Which of the handoff's glyphs. */
  name: FloatingTabIconName;
}

/** One of the four glyphs from the iOS handoff's bottom navigation. */
export function FloatingTabIcon({ name }: FloatingTabIconProps) {
  markUsed("FloatingTabIcon");
  const icon = ICONS[name];
  return (
    <svg
      viewBox={`0 0 ${icon.box} ${icon.box}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={icon.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon.body}
    </svg>
  );
}

/* ── One tab ──────────────────────────────────────────────────────────────── */

export interface FloatingTabProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** The tab's name, under the glyph and read out on the current tab too. */
  label: string;
  /** The glyph: a FloatingTabIcon, or any 24px-box SVG using currentColor. */
  icon: React.ReactNode;
  /** Marks the tab as the current page: the filled disc, no label. */
  current?: boolean;
  /** Makes the tab a link. Without it, it is a button. */
  href?: string;
  /** For a link tab. */
  target?: string;
  /** For a link tab. */
  rel?: string;
}

/**
 * One tab of the floating tab bar. It forwards its ref and other props, so it
 * can be the trigger of a menu (a Radix trigger with asChild, for example).
 */
export const FloatingTab = React.forwardRef<HTMLElement, FloatingTabProps>(function FloatingTab(
  { label, icon, current, href, className, ...rest },
  ref,
) {
  markUsed("FloatingTab");
  useInjectedStyle("hs-ftabs", BAR_CSS_MIN);
  const cls = ["hs-ftab", className].filter(Boolean).join(" ");
  const body = (
    <>
      {icon}
      <span className="hs-ftab__label">{label}</span>
    </>
  );
  if (href) {
    return (
      <a
        {...(rest as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={cls}
        href={href}
        aria-current={current ? "page" : undefined}
        aria-label={current ? label : undefined}
      >
        {body}
      </a>
    );
  }
  return (
    <button
      {...(rest as unknown as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={cls}
      aria-current={current ? "page" : undefined}
      aria-label={current ? label : undefined}
    >
      {body}
    </button>
  );
});

/* ── The bar ──────────────────────────────────────────────────────────────── */

export interface FloatingTabBarProps {
  /** FloatingTab elements, or anything that renders one. */
  children: React.ReactNode;
  /** Accessible name of the navigation. @default "Main" */
  label?: string;
  /** Fixed to the foot of the screen. Turn it off to place the bar yourself. @default true */
  floating?: boolean;
  /** Slides the bar away, for the foot of a page. */
  hidden?: boolean;
  /** Stacking order when floating. @default 40 */
  zIndex?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** The mobile bottom navigation from the iOS handoff: a floating frosted pill of tabs. */
export function FloatingTabBar({
  children,
  label = "Main",
  floating = true,
  hidden,
  zIndex,
  className,
  style,
}: FloatingTabBarProps) {
  markUsed("FloatingTabBar");
  useInjectedStyle("hs-ftabs", BAR_CSS_MIN);
  return (
    <nav
      aria-label={label}
      className={[
        "hs-ftabs",
        floating ? "hs-ftabs--floating" : "",
        hidden ? "hs-ftabs--hidden" : "",
        className,
      ].filter(Boolean).join(" ")}
      style={{ ...(zIndex !== undefined ? ({ "--hs-ftabs-z": zIndex } as React.CSSProperties) : null), ...style }}
      aria-hidden={hidden || undefined}
    >
      {children}
    </nav>
  );
}
