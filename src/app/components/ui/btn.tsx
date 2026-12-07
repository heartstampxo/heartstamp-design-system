import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "./utils";
import { Tip } from "./hs-tip";
import { markUsed } from "../../../usage";

/* ─────────────────────────────────────────────────────────────
   Btn — HeartStamp primary button primitive
   ·  Built with cva — variant/size map to explicit hs-btn--* classes
   ·  All colours driven by HeartStamp --color-* semantic tokens
   ·  Sizing / spacing driven by --btn-* / --radius-button tokens
   ·  No JS hover state — uses CSS :hover / :active / :disabled
   ·  Text color applied via inline style (dynamic per-variant)
   ·  Styles live in btn.css — no Tailwind utilities in this file
───────────────────────────────────────────────────────────── */

/* ── Text colour per variant (inline style — see note above) ─ */
const COLOR_MAP: Record<string, string> = {
  default:          "var(--color-text-on-primary)",
  secondary:        "var(--color-text-on-secondary)",
  outline:          "var(--color-text-primary)",
  ghost:            "var(--color-brand-primary)",
  "primary-ghost":  "var(--btn-primary-ghost-color)",
  "secondary-ghost":"var(--color-brand-secondary)",
  link:             "var(--color-text-link)",
  destructive:      "var(--color-text-on-primary)",
};

const btnVariants = cva(
  /* ── base — all visual rules in btn.css (.hs-btn) ─────────── */
  "hs-btn",
  {
    variants: {
      /* ── colour variants ────────────────────────────────────── */
      variant: {
        default:          "hs-btn--default",
        secondary:        "hs-btn--secondary",
        outline:          "hs-btn--outline",
        ghost:            "hs-btn--ghost",
        "primary-ghost":  "hs-btn--primary-ghost",
        "secondary-ghost":"hs-btn--secondary-ghost",
        link:             "hs-btn--link",
        destructive:      "hs-btn--destructive",
      },

      /* ── size variants ──────────────────────────────────────── */
      size: {
        default:   "hs-btn--size-default",
        sm:        "hs-btn--size-sm",
        lg:        "hs-btn--size-lg",
        xl:        "hs-btn--size-xl",
        xxl:       "hs-btn--size-xxl",
        "icon-sm": "hs-btn--size-icon-sm",
        icon:      "hs-btn--size-icon",
        "icon-lg": "hs-btn--size-icon-lg",
        "icon-xl": "hs-btn--size-icon-xl",
        "icon-xxl": "hs-btn--size-icon-xxl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

/* ── Types ───────────────────────────────────────────────────── */
export type BtnVariant = NonNullable<VariantProps<typeof btnVariants>["variant"]>;
export type BtnSize    = NonNullable<VariantProps<typeof btnVariants>["size"]>;

export interface BtnProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof btnVariants> {
  /** Tooltip shown on hover when the button is disabled. Defaults to "Disabled". */
  disabledTooltip?: string;
  /** Shows a spinner and disables interaction. Does not show the disabled tooltip. */
  loading?: boolean;
}

/* useLayoutEffect warns during SSR; fall back to useEffect on the server */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ── Component ───────────────────────────────────────────────── */
/* forwardRef, not a ref prop: the package supports React 18, where a function
   component only gets its ref this way. A trigger with asChild (dropdown menu,
   popover, tooltip) passes its anchor through this ref. */
export const Btn = React.forwardRef<HTMLButtonElement, BtnProps>(function Btn({
  variant = "default",
  size    = "default",
  type    = "button",
  className,
  style,
  children,
  disabledTooltip = "Disabled",
  loading,
  ...props
}, forwardedRef) {
  markUsed("Btn");
  const textColor = COLOR_MAP[variant ?? "default"];

  /* Loading never changes the button's size. The width at rest is measured
     after every non-loading render, and while loading the button is held at
     it, so swapping the label (e.g. "Save" to "Saving…") or adding the
     spinner does not make the button jump. A width passed in style wins. */
  const ref = useRef<HTMLButtonElement | null>(null);
  /* The button keeps its own ref for the measurement and also fills the ref
     it is given. Dropping that one leaves an asChild trigger with no anchor,
     so its menu opens but is never positioned. */
  const setRef = useCallback((node: HTMLButtonElement | null) => {
    ref.current = node;
    if (typeof forwardedRef === "function") {
      /* React 19 lets a callback ref return a cleanup. Typed as unknown
         because the React 18 types say it returns nothing. */
      const cleanup: unknown = forwardedRef(node);
      if (typeof cleanup === "function") {
        return () => {
          ref.current = null;
          (cleanup as () => void)();
        };
      }
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
    return undefined;
  }, [forwardedRef]);
  const restWidth = useRef<number | null>(null);
  useIsoLayoutEffect(() => {
    if (!loading && ref.current) restWidth.current = ref.current.getBoundingClientRect().width;
  });
  const lockedWidth = loading && restWidth.current ? { width: restWidth.current } : undefined;

  const button = (
    <button
      type={type}
      className={cn(btnVariants({ variant, size }), loading && "hs-btn--loading", className)}
      style={{ color: textColor, ...lockedWidth, ...style }}
      disabled={props.disabled || loading}
      aria-busy={loading || undefined}
      {...props}
      ref={setRef}
    >
      {loading ? (
        <>
          <Loader2 size={15} className="hs-btn__spinner" />
          {children}
        </>
      ) : children}
    </button>
  );

  if (props.disabled) {
    return <Tip label={disabledTooltip}>{button}</Tip>;
  }

  return button;
});
