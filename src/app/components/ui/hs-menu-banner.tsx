import * as React from "react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   MENU BANNER — the mobile form of the category page banner, shown at the top
   of an occasion's second level in the menu drawer.

   A full-width rounded image with the occasion's name set in white over a
   dark fade at its foot, so the name holds on any art. With href or onClick
   it is a link to the occasion's page; without, it is a plain heading. With
   no image it falls back to the muted surface and dark text, and `loading`
   shows a skeleton of the same size while the art is fetched.
   ═══════════════════════════════════════════════════════════════════════════ */

const BANNER_CSS = `
.hs-mbanner {
  position: relative;
  display: flex;
  align-items: flex-end;
  box-sizing: border-box;
  width: 100%;
  height: var(--hs-mbanner-h, 112px);
  margin: 0 0 var(--space-2);
  padding: var(--space-4);
  border: 0;
  border-radius: var(--radius-3xl);
  overflow: hidden;
  isolation: isolate;
  background: var(--color-bg-muted);
  color: var(--color-text-primary);
  text-align: left;
  text-decoration: none;
  font: inherit;
  -webkit-tap-highlight-color: transparent;
}
a.hs-mbanner, button.hs-mbanner { cursor: pointer; }
.hs-mbanner__img {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--hs-mbanner-pos, 50% 50%);
  transition: transform 400ms cubic-bezier(0.16, 0.84, 0.24, 1);
}
.hs-mbanner--art::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 35%, rgba(0, 0, 0, 0.55) 100%);
}
.hs-mbanner--art { color: var(--color-text-on-primary); }
.hs-mbanner__title {
  font-family: var(--font-family-heading);
  font-size: var(--font-size-h3-sm);
  line-height: var(--line-height-h3-sm);
  font-weight: var(--font-weight-semibold);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hs-mbanner__sub {
  display: block;
  margin-top: var(--space-0-5);
  font-family: var(--font-family-body);
  font-size: var(--font-size-body-13);
  font-weight: var(--font-weight-medium);
  opacity: 0.9;
}
@media (hover: hover) {
  a.hs-mbanner:hover .hs-mbanner__img,
  button.hs-mbanner:hover .hs-mbanner__img { transform: scale(1.03); }
}
a.hs-mbanner:active, button.hs-mbanner:active { transform: scale(0.99); }
.hs-mbanner:focus-visible {
  outline: 2px solid var(--color-brand-primary);
  outline-offset: 2px;
}
.hs-mbanner--loading {
  background: linear-gradient(90deg, var(--color-bg-muted) 0%, var(--color-state-hover) 50%, var(--color-bg-muted) 100%);
  background-size: 200% 100%;
  animation: hs-mbanner-shimmer 1.4s linear infinite;
}
@keyframes hs-mbanner-shimmer {
  from { background-position: 100% 0; }
  to   { background-position: -100% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .hs-mbanner__img { transition: none; }
  .hs-mbanner--loading { animation: none; }
}
`;

const BANNER_CSS_MIN = cssMin(BANNER_CSS);

export interface MenuBannerProps {
  /** The occasion's name, set over the art. */
  title: React.ReactNode;
  /** An optional second line under the title, such as "1,914 designs". */
  subtitle?: React.ReactNode;
  /** The banner art. Without it the banner uses the muted surface and dark text. */
  image?: string;
  /** CSS object-position for the art, to keep the subject in frame. @default "50% 50%" */
  imagePosition?: string;
  /** Makes the banner a link to the occasion's page. */
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  /** Shows a skeleton of the same size while the art loads. */
  loading?: boolean;
  /** Height in px. @default 112 */
  height?: number;
  className?: string;
}

/**
 * The category banner, sized for the menu drawer: rounded art with the
 * occasion's name in white at its foot.
 */
export function MenuBanner({
  title,
  subtitle,
  image,
  imagePosition,
  href,
  onClick,
  loading,
  height,
  className,
}: MenuBannerProps) {
  markUsed("MenuBanner");
  useInjectedStyle("hs-mbanner", BANNER_CSS_MIN);

  const style = {
    ...(height !== undefined ? { "--hs-mbanner-h": `${height}px` } : null),
    ...(imagePosition ? { "--hs-mbanner-pos": imagePosition } : null),
  } as React.CSSProperties;

  if (loading) {
    return (
      <div
        className={["hs-mbanner", "hs-mbanner--loading", className].filter(Boolean).join(" ")}
        style={style}
        aria-busy="true"
        aria-label="Loading"
      />
    );
  }

  const cls = ["hs-mbanner", image ? "hs-mbanner--art" : "", className].filter(Boolean).join(" ");
  const body = (
    <>
      {image && <img className="hs-mbanner__img" src={image} alt="" />}
      <span>
        <span className="hs-mbanner__title">{title}</span>
        {subtitle && <span className="hs-mbanner__sub">{subtitle}</span>}
      </span>
    </>
  );

  if (href) return <a className={cls} style={style} href={href} onClick={onClick}>{body}</a>;
  if (onClick) return <button type="button" className={cls} style={style} onClick={onClick}>{body}</button>;
  return <div className={cls} style={style} role="heading" aria-level={2}>{body}</div>;
}
