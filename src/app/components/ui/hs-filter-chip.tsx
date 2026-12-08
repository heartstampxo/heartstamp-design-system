import * as React from "react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   FILTER CHIP — the pills across the top of a mobile listing page.

   Unselected: an outlined pill on the page. Selected: filled in the ink
   colour with light text, so the active filter reads at a glance. A chip can
   lead with an icon (the Filters chip's sliders) and carry a count of the
   filters applied behind it. A row of chips scrolls sideways.

   It is a toggle button: `selected` sets aria-pressed. For a chip that opens
   a sheet rather than toggling, leave `selected` unset and it is a plain
   button.
   ═══════════════════════════════════════════════════════════════════════════ */

const CHIP_CSS = `
.hs-fchip {
  appearance: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1-5);
  flex: 0 0 auto;
  height: 36px;
  margin: 0;
  padding: 0 var(--space-3-5);
  border: 1px solid var(--color-element-subtle);
  border-radius: var(--radius-full);
  background: var(--color-bg-main);
  color: var(--color-text-primary);
  font-family: var(--font-family-body);
  font-size: var(--font-size-btn);
  font-weight: var(--font-weight-btn);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
}
.hs-fchip svg { width: 16px; height: 16px; flex: 0 0 auto; }
@media (hover: hover) {
  .hs-fchip:hover { background: var(--color-state-hover); }
}
.hs-fchip:active { background: var(--color-state-pressed); }
.hs-fchip:focus-visible {
  outline: 2px solid var(--color-brand-primary);
  outline-offset: 2px;
}
.hs-fchip--selected,
.hs-fchip--selected:hover,
.hs-fchip--selected:active {
  background: var(--color-brand-secondary);
  border-color: var(--color-brand-secondary);
  color: var(--color-text-on-secondary);
}
.hs-fchip--selected:active { background: var(--color-brand-secondary-pressed); }
.hs-fchip:disabled {
  background: var(--color-bg-main);
  border-color: var(--color-element-subtle);
  color: var(--color-text-disabled);
  cursor: default;
}
.hs-fchip__count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 var(--space-1);
  border-radius: var(--radius-full);
  background: var(--color-brand-primary);
  color: var(--color-text-on-primary);
  font-size: var(--font-size-label-12);
  font-weight: var(--font-weight-bold);
}
@media (prefers-reduced-motion: reduce) {
  .hs-fchip { transition: none; }
}
`;

const CHIP_CSS_MIN = cssMin(CHIP_CSS);

export interface FilterChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** The chip's text. */
  label: React.ReactNode;
  /**
   * Fills the chip in the ink colour and sets aria-pressed. Leave it unset
   * for a chip that opens something rather than toggling.
   */
  selected?: boolean;
  /** An icon before the label, such as the sliders on the Filters chip. */
  icon?: React.ReactNode;
  /** A number badge after the label: how many filters are applied. Hidden at 0. */
  count?: number;
}

/** A pill that filters a mobile listing. Outlined, or filled when selected. */
export function FilterChip({ label, selected, icon, count, className, type = "button", ...rest }: FilterChipProps) {
  markUsed("FilterChip");
  useInjectedStyle("hs-fchip", CHIP_CSS_MIN);
  return (
    <button
      {...rest}
      type={type}
      className={["hs-fchip", selected ? "hs-fchip--selected" : "", className].filter(Boolean).join(" ")}
      aria-pressed={selected === undefined ? undefined : selected}
    >
      {icon}
      <span>{label}</span>
      {count ? <span className="hs-fchip__count">{count}</span> : null}
    </button>
  );
}
