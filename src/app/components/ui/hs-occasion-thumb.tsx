import * as React from "react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   OCCASION THUMB — a round occasion picture with its name under it.

   The "Shop by occasion" row on the mobile home and in the menu: a 64px
   circle of card art and a centred label. A row of them scrolls sideways.
   `selected` rings the circle in the ink colour for a row that filters.
   ═══════════════════════════════════════════════════════════════════════════ */

const THUMB_CSS = `
.hs-othumb {
  appearance: none;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1-5);
  /* At least the circle plus a little air, and wide enough for the name:
     "Graduation" must not be cut. Only a name past 40px wider than the circle
     is trimmed. */
  min-width: calc(var(--hs-othumb-size, 64px) + var(--space-3));
  max-width: calc(var(--hs-othumb-size, 64px) + var(--space-10));
  flex: 0 0 auto;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-text-primary);
  text-decoration: none;
  font-family: var(--font-family-body);
  font-size: var(--font-size-label-15);
  line-height: var(--line-height-label-15);
  font-weight: var(--font-weight-regular);
  -webkit-tap-highlight-color: transparent;
}
a.hs-othumb, button.hs-othumb { cursor: pointer; }
.hs-othumb__img {
  position: relative;
  display: block;
  width: var(--hs-othumb-size, 64px);
  height: var(--hs-othumb-size, 64px);
  border-radius: var(--radius-full);
  overflow: hidden;
  background: var(--color-bg-muted);
  box-shadow: 0 0 0 1px var(--color-element-subtle);
  transition: transform 200ms ease, box-shadow 200ms ease;
}
.hs-othumb__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.hs-othumb__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
@media (hover: hover) {
  a.hs-othumb:hover .hs-othumb__img,
  button.hs-othumb:hover .hs-othumb__img { transform: scale(1.04); }
}
a.hs-othumb:active .hs-othumb__img,
button.hs-othumb:active .hs-othumb__img { transform: scale(0.96); }
.hs-othumb:focus-visible { outline: none; }
.hs-othumb:focus-visible .hs-othumb__img {
  box-shadow: 0 0 0 2px var(--color-bg-main), 0 0 0 4px var(--color-brand-primary);
}
.hs-othumb[aria-pressed="true"] .hs-othumb__img,
.hs-othumb[aria-current="page"] .hs-othumb__img {
  box-shadow: 0 0 0 2px var(--color-bg-main), 0 0 0 4px var(--color-brand-secondary);
}
.hs-othumb[aria-pressed="true"] .hs-othumb__label,
.hs-othumb[aria-current="page"] .hs-othumb__label { font-weight: var(--font-weight-semibold); }
@media (prefers-reduced-motion: reduce) {
  .hs-othumb__img { transition: none; }
}
`;

const THUMB_CSS_MIN = cssMin(THUMB_CSS);

export interface OccasionThumbProps {
  /** The occasion's name, under the circle. */
  label: string;
  /** Card art for the circle. Without it the circle shows the muted surface. */
  image?: string;
  /** Makes it a link. Without it, it is a button. */
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  /**
   * Rings the circle in the ink colour. On a link it marks the current page;
   * on a button it is a toggle, for a row that filters.
   */
  selected?: boolean;
  /** Circle diameter in px. @default 64 */
  size?: number;
  className?: string;
}

/** A round occasion picture with its name under it. */
export function OccasionThumb({ label, image, href, onClick, selected, size, className }: OccasionThumbProps) {
  markUsed("OccasionThumb");
  useInjectedStyle("hs-othumb", THUMB_CSS_MIN);

  const cls = ["hs-othumb", className].filter(Boolean).join(" ");
  const style = size !== undefined ? ({ "--hs-othumb-size": `${size}px` } as React.CSSProperties) : undefined;
  const body = (
    <>
      <span className="hs-othumb__img">{image && <img src={image} alt="" loading="lazy" />}</span>
      <span className="hs-othumb__label">{label}</span>
    </>
  );

  if (href) {
    return (
      <a className={cls} style={style} href={href} onClick={onClick} aria-current={selected ? "page" : undefined}>
        {body}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      style={style}
      onClick={onClick}
      aria-pressed={selected === undefined ? undefined : selected}
    >
      {body}
    </button>
  );
}
