import * as React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   MENU ROW — one line of the mobile mega menu, in four styles.

   section  Uppercase label over a group, with an optional count:
            "SEND A CARD · 1,914 cards". Not interactive.
   main     A category that opens the next level: medium weight, optional
            round thumbnail, chevron on the right.
   sub      A leaf link inside a category: regular weight, no chevron,
            optional thumbnail.
   all      "All birthday cards": the shortcut to the full listing, in the
            brand colour with an arrow.

   Interactive rows are links when given href and buttons otherwise. Main and
   sub rows draw a hairline under themselves; the last one in a list can turn
   it off with divider={false}.
   ═══════════════════════════════════════════════════════════════════════════ */

const ROW_CSS = `
.hs-mrow {
  appearance: none;
  box-sizing: border-box;
  width: 100%;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-text-primary);
  text-align: left;
  text-decoration: none;
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-15);
  line-height: var(--line-height-body-15);
  -webkit-tap-highlight-color: transparent;
}
a.hs-mrow, button.hs-mrow { cursor: pointer; }
/* Interactive rows reach 8px past the drawer's padding on each side, so the
   hover and press fills have room around the text while the text itself
   stays on the drawer's 16px line. */
.hs-mrow--main, .hs-mrow--sub, .hs-mrow--all {
  position: relative;
  width: calc(100% + 2 * var(--space-2));
  margin-inline: calc(-1 * var(--space-2));
  padding-inline: var(--space-2);
  border-radius: var(--radius-lg);
}
.hs-mrow--main { min-height: 56px; font-weight: var(--font-weight-medium); }
.hs-mrow--sub  { min-height: 44px; font-weight: var(--font-weight-regular); }
.hs-mrow--thumb.hs-mrow--sub { min-height: 52px; }
.hs-mrow--divider::after {
  content: "";
  position: absolute;
  left: var(--space-2);
  right: var(--space-2);
  bottom: 0;
  height: 1px;
  background: var(--color-element-subtle);
}
.hs-mrow--thumb.hs-mrow--divider::after { left: calc(var(--space-2) + 40px + var(--space-3)); }

.hs-mrow--section {
  gap: var(--space-1-5);
  padding: var(--space-5) 0 var(--space-2);
  font-size: var(--font-size-label-12);
  line-height: var(--line-height-label-12);
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
}
.hs-mrow--section:first-child { padding-top: var(--space-2); }
.hs-mrow__count {
  font-weight: var(--font-weight-regular);
  letter-spacing: 0;
  text-transform: none;
}
.hs-mrow__count::before { content: "·"; margin-right: var(--space-1-5); }

.hs-mrow--all {
  min-height: 44px;
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-link);
  gap: var(--space-1-5);
}

.hs-mrow__thumb {
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  border-radius: var(--radius-full);
  object-fit: cover;
  background: var(--color-bg-muted);
}
.hs-mrow__label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-mrow--all .hs-mrow__label { flex: 0 1 auto; }
.hs-mrow__chev { flex: 0 0 auto; color: var(--color-text-secondary); }
.hs-mrow__arrow { flex: 0 0 auto; }
.hs-mrow__meta {
  flex: 0 0 auto;
  font-size: var(--font-size-body-13);
  font-weight: var(--font-weight-regular);
  color: var(--color-text-secondary);
}

@media (hover: hover) {
  a.hs-mrow:hover, button.hs-mrow:hover { background: var(--color-state-hover); }
  .hs-mrow--all:hover { background: none !important; }
  .hs-mrow--all:hover .hs-mrow__label { text-decoration: underline; text-underline-offset: 3px; }
}
a.hs-mrow:active, button.hs-mrow:active { background: var(--color-state-pressed); }
.hs-mrow--all:active { background: var(--color-brand-primary-dim); }
.hs-mrow:focus-visible {
  outline: 2px solid var(--color-brand-primary);
  outline-offset: 2px;
}
.hs-mrow[aria-current="page"] { color: var(--color-text-link); }
.hs-mrow[aria-current="page"] .hs-mrow__chev { color: inherit; }
.hs-mrow[aria-disabled="true"] {
  color: var(--color-text-disabled);
  cursor: default;
  pointer-events: none;
}
.hs-mrow[aria-disabled="true"] .hs-mrow__thumb { opacity: var(--inp-opacity-disabled); }
`;

const ROW_CSS_MIN = cssMin(ROW_CSS);

export type MenuRowVariant = "section" | "main" | "sub" | "all";

export interface MenuRowProps {
  /** Which of the four styles. @default "main" */
  variant?: MenuRowVariant;
  /** The row's text. */
  label: React.ReactNode;
  /**
   * Section rows: the count after the label, already worded, such as
   * "1,914 cards". Main and sub rows: a quiet value on the right.
   */
  count?: React.ReactNode;
  /** Image URL for a 40px round thumbnail before the label. Main and sub rows. */
  thumbnail?: string;
  /** Makes the row a link. Without it, an interactive row is a button. */
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  /** The hairline under main and sub rows. Turn it off on the last row of a list. @default true */
  divider?: boolean;
  /** Marks the row as the page the user is on. */
  current?: boolean;
  /** Greys the row out and stops it reacting. */
  disabled?: boolean;
  className?: string;
}

/**
 * A row of the mobile mega menu: a section header, a category that opens the
 * next level, a leaf link, or the "All X" shortcut in the brand colour.
 */
export function MenuRow({
  variant = "main",
  label,
  count,
  thumbnail,
  href,
  onClick,
  divider = true,
  current,
  disabled,
  className,
}: MenuRowProps) {
  markUsed("MenuRow");
  useInjectedStyle("hs-mrow", ROW_CSS_MIN);

  if (variant === "section") {
    return (
      <div className={["hs-mrow", "hs-mrow--section", className].filter(Boolean).join(" ")} role="heading" aria-level={3}>
        <span>{label}</span>
        {count != null && count !== "" && <span className="hs-mrow__count">{count}</span>}
      </div>
    );
  }

  const listRow = variant === "main" || variant === "sub";
  const cls = [
    "hs-mrow",
    `hs-mrow--${variant}`,
    listRow && thumbnail ? "hs-mrow--thumb" : "",
    listRow && divider ? "hs-mrow--divider" : "",
    className,
  ].filter(Boolean).join(" ");

  const body = (
    <>
      {listRow && thumbnail && <img className="hs-mrow__thumb" src={thumbnail} alt="" loading="lazy" />}
      <span className="hs-mrow__label">{label}</span>
      {listRow && count != null && count !== "" && <span className="hs-mrow__meta">{count}</span>}
      {variant === "main" && <ChevronRight className="hs-mrow__chev" size={18} aria-hidden="true" />}
      {variant === "all" && <ArrowRight className="hs-mrow__arrow" size={16} aria-hidden="true" />}
    </>
  );

  const shared = {
    className: cls,
    onClick: disabled ? undefined : onClick,
    "aria-current": current ? ("page" as const) : undefined,
    "aria-disabled": disabled || undefined,
  };

  if (href && !disabled) {
    return <a {...shared} href={href}>{body}</a>;
  }
  return (
    <button {...shared} type="button" disabled={disabled}>
      {body}
    </button>
  );
}
