import * as React from "react";
import { ArrowRight } from "lucide-react";
import { useInjectedStyle, cssMin } from "./hs-style-inject";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════════════════════════
   LISTING CROSS LINK — the way to the other product at the end of a listing.

   Cards and invitations live on separate listing pages, so the end of one
   offers the other: "Looking for birthday invitations?" over a brand-colour
   link. Centred, under a hairline, with room above the floating bottom nav.
   The whole block is the link, so the tap target is generous.
   ═══════════════════════════════════════════════════════════════════════════ */

const XLINK_CSS = `
.hs-xlink {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  width: 100%;
  margin: 0;
  padding: var(--space-6) var(--space-4);
  border-top: 1px solid var(--color-element-subtle);
  color: var(--color-text-primary);
  text-align: center;
  text-decoration: none;
  font-family: var(--font-family-body);
  -webkit-tap-highlight-color: transparent;
}
.hs-xlink__q {
  font-size: var(--font-size-body-15);
  line-height: var(--line-height-body-15);
  color: var(--color-text-secondary);
}
.hs-xlink__cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1-5);
  font-size: var(--font-size-label-sb-15);
  line-height: var(--line-height-label-15);
  font-weight: var(--font-weight-label-sb-15);
  color: var(--color-text-link);
}
.hs-xlink__cta svg { transition: transform 200ms ease; }
@media (hover: hover) {
  .hs-xlink:hover .hs-xlink__cta span { text-decoration: underline; text-underline-offset: 3px; }
  .hs-xlink:hover .hs-xlink__cta svg { transform: translateX(2px); }
}
.hs-xlink:active { background: var(--color-brand-primary-dim); }
.hs-xlink:focus-visible {
  outline: 2px solid var(--color-brand-primary);
  outline-offset: -2px;
  border-radius: var(--radius-lg);
}
@media (prefers-reduced-motion: reduce) {
  .hs-xlink__cta svg { transition: none; }
}
`;

const XLINK_CSS_MIN = cssMin(XLINK_CSS);

export interface ListingCrossLinkProps {
  /** The question, such as "Looking for birthday invitations?". */
  question: React.ReactNode;
  /** The link text, such as "See 80 birthday invitations". */
  action: React.ReactNode;
  /** Where the other listing is. */
  href: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/**
 * The link to the other product at the end of a listing page: "Looking for
 * birthday invitations?" over a brand-colour link to them.
 */
export function ListingCrossLink({ question, action, href, onClick, className }: ListingCrossLinkProps) {
  markUsed("ListingCrossLink");
  useInjectedStyle("hs-xlink", XLINK_CSS_MIN);
  return (
    <a className={["hs-xlink", className].filter(Boolean).join(" ")} href={href} onClick={onClick}>
      <span className="hs-xlink__q">{question}</span>
      <span className="hs-xlink__cta">
        <span>{action}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </span>
    </a>
  );
}
