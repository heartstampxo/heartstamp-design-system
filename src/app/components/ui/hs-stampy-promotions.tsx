import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { ThumbsDown, ThumbsUp, Heart, ChevronRight } from "lucide-react";
import { HSEmblem } from "./hs-logo";
import { Prg } from "./hs-prg";
import confettiSvg from "../../../assets/confetti.svg?url";
import likeHeart from "../../../assets/like-heart.json";
import cardImg1 from "../../../assets/promo-cards/card-1.webp";
import cardImg2 from "../../../assets/promo-cards/card-2.webp";
import cardImg3 from "../../../assets/promo-cards/card-3.webp";
import cardImg4 from "../../../assets/promo-cards/card-4.webp";
import cardImg5 from "../../../assets/promo-cards/card-5.webp";
import cardImg6 from "../../../assets/promo-cards/card-6.webp";
import { markUsed } from "../../../usage";

/* ═══════════════════════════════════════════════════════
   Types
═══════════════════════════════════════════════════════ */

export type PromoSwipeDirection = "like" | "dislike" | "super";

// Internal fly direction. "skip" = auto-advance with no user choice: the card
// tucks to the back of the deck and is NOT reported via onSwipe.
type AutoDir = PromoSwipeDirection | "skip";

export interface PromoCard {
  id: string;
  imageSrc: string;
  title: string;
}

export interface StampyPromotionsProps {
  cards?: PromoCard[];
  swipesUntilReward?: number;
  creditsEarned?: number;
  autoAdvanceSec?: number;
  onSwipe?: (card: PromoCard, dir: PromoSwipeDirection) => void;
  onClose?: () => void;
  renderInput?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/* ═══════════════════════════════════════════════════════
   Demo Cards
═══════════════════════════════════════════════════════ */

const DEMO_CARDS: PromoCard[] = [
  { id: "1", imageSrc: cardImg1, title: "Add Another Chapter"   },
  { id: "2", imageSrc: cardImg2, title: "Champion Sister Status" },
  { id: "3", imageSrc: cardImg3, title: "Best Version of You"    },
  { id: "4", imageSrc: cardImg4, title: "Endless Romance"        },
  { id: "5", imageSrc: cardImg5, title: "King of the Grill"      },
  { id: "6", imageSrc: cardImg6, title: "Still My Favorite"      },
];

// Fallback gradients for cards supplied without an imageSrc. Decorative creative
// content, not UI tokens (one entry references the brand primary via token).
const CARD_BG = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f5576c 0%, #f093fb 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
  "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
  "linear-gradient(135deg, var(--color-brand-primary, #be1d2c) 0%, #f5576c 100%)",
  "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
];

// Swipe-hint overlay RGB channels — enables dynamic alpha in rgba().
// Corresponding full-colour tokens are in tokens.css:
//   --color-brand-primary-rgb, --color-state-success-rgb, --color-state-dislike-rgb
const HINT_SUPER_RGB   = "var(--color-brand-primary-rgb, 190, 29, 44)";
const HINT_LIKE_RGB    = "var(--color-state-success-rgb, 34, 197, 94)";
const HINT_DISLIKE_RGB = "var(--color-state-dislike-rgb, 239, 68, 68)";

// Figma-derived card geometry — layout constants, not design tokens.
const CARD_W      = 193;
const CARD_H      = 301;
const CARD_SLOT_L = 32;   // left offset shared by both card slots
const CARD_SLOT_T = 15;   // top offset shared by both card slots
const STAGE_W     = 228;  // card stage container width
const STAGE_H     = 340;  // card stage container height

// Back-card visual offset from front-card (computed from Figma).
// Rotation and X-offset reduced from the Figma spec so the back card peeks less.
const ENTER_X   = -8;
const ENTER_Y   = 5;
const ENTER_ROT = -4;

// Animation easing / distance constants.
const FLY_DISTANCE_X = 620;
const FLY_DISTANCE_Y = 660;

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

// ── Shared card visuals ──────────────────────────────────────
const CARD_RADIUS   = "var(--radius-lg, 8px)";
const CARD_SHADOW   = "0 4px 14px rgba(0, 0, 0, 0.08)";  // soft, static — never toggles
const CARD_SCRIM_BG = "rgba(0, 0, 0, 0.18)";             // depth dim for cards behind the front

// Base container shared by the interactive slots and the static backdrop card.
const cardBaseStyle: React.CSSProperties = {
  position: "absolute",
  left: CARD_SLOT_L, top: CARD_SLOT_T,
  width: CARD_W, height: CARD_H,
  borderRadius: CARD_RADIUS,
  backgroundColor: "var(--color-bg-main, #ffffff)",
  border: "1px solid var(--color-element-subtle, rgba(36,36,35,0.1))",
  display: "flex", flexDirection: "column",
  overflow: "hidden",
  userSelect: "none",
  boxShadow: CARD_SHADOW,
};

/* ═══════════════════════════════════════════════════════
   Super-like Hearts  (Heart spark Lottie)
   Plays a single pass of the Lottie centered over the stage
   each time `trigger` increments (i.e. on every super-like).
═══════════════════════════════════════════════════════ */

// Playback speed multiplier for the ~3s source clip.
const SUPER_LOTTIE_SPEED = 1.4;
// Square render size for the centered heart-spark animation.
const SUPER_LOTTIE_SIZE = 240;

function SuperLikeHearts({ trigger }: { trigger: number }) {
  const [active, setActive] = useState(false);
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    if (!trigger) return;
    setActive(true);
  }, [trigger]);

  if (!active) return null;

  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      pointerEvents: "none", zIndex: 1,
    }}>
      <Lottie
        key={trigger}            /* remount → replay on each super-like */
        lottieRef={lottieRef}
        animationData={likeHeart}
        loop={false}
        onDOMLoaded={() => lottieRef.current?.setSpeed(SUPER_LOTTIE_SPEED)}
        onComplete={() => setActive(false)}
        style={{ width: SUPER_LOTTIE_SIZE, height: SUPER_LOTTIE_SIZE }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Reward Confetti
═══════════════════════════════════════════════════════ */

// Animated confetti burst (SMIL SVG). Rendered via <img> so its built-in
// animation plays; mounting fresh restarts the burst timeline from zero.
function RewardConfetti({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.img
          key="conf"
          src={confettiSvg}
          alt=""
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          transition={{ duration: 0.2 }}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            pointerEvents: "none",
            zIndex: 5,
          }}
        />
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════
   Card Image
═══════════════════════════════════════════════════════ */

function CardImage({ src, idx }: { src: string; idx: number }) {
  const topRadius = "var(--radius-lg, 8px) var(--radius-lg, 8px) 0 0";
  return (
    <>
      {src ? (
        <img
          src={src}
          alt=""
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            borderRadius: topRadius,
            pointerEvents: "none",
          }}
        />
      ) : (
        <div style={{ position: "absolute", inset: 0, background: CARD_BG[idx % CARD_BG.length], borderRadius: topRadius }} />
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   Card Footer
═══════════════════════════════════════════════════════ */

function CardFooter({ title }: { title: string }) {
  return (
    <div style={{
      borderTop: "1px solid var(--color-element-subtle, rgba(36,36,35,0.1))",
      display: "flex", alignItems: "center",
      gap: "var(--space-6, 24px)",
      // Padding is identical for front and back so the text never reflows
      // when a rising card takes over the front role.
      padding: "var(--space-2-5, 10px) var(--space-4, 16px)",
      backgroundColor: "var(--color-bg-main, #ffffff)",
      flexShrink: 0, width: "100%", overflow: "hidden",
    }}>
      <span style={{
        flex: 1, minWidth: 0,
        fontSize: "var(--font-size-body-13-bd, 13px)",
        fontWeight: "var(--font-weight-body-13-bd, 700)" as React.CSSProperties["fontWeight"],
        color: "var(--color-text-primary, #242423)",
        lineHeight: 1,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>
        {title}
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: "var(--space-1-5, 6px)", flexShrink: 0 }}>
        <span style={{
          fontSize: "var(--font-size-body-13-bd, 13px)",
          fontWeight: "var(--font-weight-body-13-bd, 700)" as React.CSSProperties["fontWeight"],
          color: "var(--color-brand-primary, #be1d2c)",
          lineHeight: 1, whiteSpace: "nowrap",
        }}>
          Inside
        </span>
        <ChevronRight size={14} color="var(--color-brand-primary, #be1d2c)" />
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Swipe Direction Hint Overlay
   progress: -1..1  (like / dislike)
   superProgress: 0..1
═══════════════════════════════════════════════════════ */

function SwipeHint({ progress, superProgress }: { progress: number; superProgress: number }) {
  const isSuper   = superProgress > 0.25;
  const isLike    = !isSuper && progress > 0.25;
  const isDislike = !isSuper && progress < -0.25;
  if (!isLike && !isDislike && !isSuper) return null;

  const alpha = Math.min(1, isSuper ? superProgress : Math.abs(progress));

  const bg = isSuper
    ? `rgba(${HINT_SUPER_RGB}, ${alpha * 0.15})`
    : isLike
      ? `rgba(${HINT_LIKE_RGB}, ${alpha * 0.15})`
      : `rgba(${HINT_DISLIKE_RGB}, ${alpha * 0.15})`;

  return (
    <div style={{
      position: "absolute", inset: 0,
      borderRadius: "var(--radius-lg, 8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: bg,
      zIndex: 3, pointerEvents: "none",
    }}>
      {isSuper && (
        <Heart
          size={52}
          fill="var(--color-brand-primary, #be1d2c)"
          color="var(--color-brand-primary, #be1d2c)"
          style={{ opacity: alpha }}
        />
      )}
      {isLike && (
        <ThumbsUp
          size={52}
          color="var(--color-state-success, #22c55e)"
          style={{ opacity: alpha }}
        />
      )}
      {isDislike && (
        <ThumbsDown
          size={52}
          color="var(--color-state-dislike, #ef4444)"
          style={{ opacity: alpha }}
        />
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CardFace — shared inner content for every card: artwork,
   footer, and the depth scrim. `children` overlays the artwork
   (e.g. the SwipeHint on the interactive front card).
═══════════════════════════════════════════════════════ */

function CardFace({
  card, cardIdx, scrimOpacity, scrimTransition = "none", children,
}: {
  card: PromoCard;
  cardIdx: number;
  scrimOpacity: number;
  scrimTransition?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <div style={{ flex: 1, position: "relative" }}>
        <CardImage src={card.imageSrc} idx={cardIdx} />
        {children}
      </div>
      <CardFooter title={card.title} />
      {/* Depth scrim — dims a card while it sits behind. The front card passes 0; a
          rising card fades it out (scrimTransition); a settling/back card snaps it on. */}
      <div
        aria-hidden
        style={{
          position: "absolute", inset: 0,
          borderRadius: CARD_RADIUS,
          background: CARD_SCRIM_BG,
          opacity: scrimOpacity,
          transition: scrimTransition,
          pointerEvents: "none",
          zIndex: 4,
        }}
      />
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   CardSlot — unified front / back card
   Two permanent instances ("slot-a", "slot-b") ping-pong roles on
   each swipe so no component ever remounts mid-animation.

   Both slots share the same base CSS position (CARD_SLOT_L, CARD_SLOT_T).
   Visual position is controlled entirely via CSS transform:
     Front:  translate(0px, 0px) rotate(0deg)
     Back:   translate(ENTER_X px, ENTER_Y px) rotate(ENTER_ROT deg)

   Swipe flow (one full cycle):
     1. Front slot: flyOut() — immediate CSS fly animation, then signals
        parent via onSwipeCommit() so the back slot can start rising.
     2. Back slot: shouldRise=true → CSS transition back→front (450 ms).
     3. onRiseComplete() fires → parent increments swipeCount → roles swap.
     4. Old front slot (now back role): snaps to back position off-screen.
     5. Old back slot (now front role): interactivity enabled.
═══════════════════════════════════════════════════════ */

interface CardSlotProps {
  card:           PromoCard;
  cardIdx:        number;
  isFront:        boolean;
  shouldRise:     boolean;
  autoSwipe:      AutoDir | null;
  onSwipeCommit:  (dir: AutoDir) => void;
  onRiseComplete: () => void;
}

const getEventPos = (e: MouseEvent | TouchEvent) =>
  "touches" in e
    ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
    : { x: e.clientX, y: e.clientY };

function CardSlot({
  card, cardIdx, isFront, shouldRise, autoSwipe, onSwipeCommit, onRiseComplete,
}: CardSlotProps) {
  const cardRef     = useRef<HTMLDivElement>(null);
  const startRef    = useRef<{ x: number; y: number } | null>(null);
  const deltaRef    = useRef({ dx: 0, dy: 0 });   // latest raw drag delta
  const progressRef = useRef(0);
  const superRef    = useRef(0);
  const busyRef     = useRef(false);
  const enteredRef  = useRef(false);
  const skipTimerRef = useRef<number | null>(null);  // phase-2 timer for the skip animation
  const prevIsFront = useRef(isFront);
  // Stable ref wrappers so effects never capture stale callbacks.
  const onRiseRef   = useRef(onRiseComplete);
  const onCommitRef = useRef(onSwipeCommit);
  onRiseRef.current   = onRiseComplete;
  onCommitRef.current = onSwipeCommit;

  const [isInteracting, setIsInteracting] = useState(false);
  const [progress,      setProgress]      = useState(0);
  const [superProgress, setSuperProgress] = useState(0);
  // During a skip the front card tucks behind the deck, so it drops below the
  // rising card (zIndex 0) instead of staying on top.
  const [skipping,      setSkipping]      = useState(false);

  /* ── Set initial position on mount ─────────────────────────── */
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "none";
    if (isFront) {
      el.style.transform = "translate(0px, 0px) rotate(0deg)";
      enteredRef.current = true;
    } else {
      el.style.transform = `translate(${ENTER_X}px, ${ENTER_Y}px) rotate(${ENTER_ROT}deg)`;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // mount only — reads isFront from first render

  /* ── Clear the skip phase-2 timer on unmount ───────────────── */
  useEffect(() => () => { if (skipTimerRef.current) clearTimeout(skipTimerRef.current); }, []);

  /* ── Handle role changes ────────────────────────────────────── */
  useEffect(() => {
    const wasFront = prevIsFront.current;
    prevIsFront.current = isFront;

    if (!isFront && wasFront) {
      // front → back: just flew off-screen; snap to back position instantly.
      const el = cardRef.current;
      if (!el) return;
      if (skipTimerRef.current) { clearTimeout(skipTimerRef.current); skipTimerRef.current = null; }
      el.style.transition = "none";
      el.style.transform  = `translate(${ENTER_X}px, ${ENTER_Y}px) rotate(${ENTER_ROT}deg)`;
      busyRef.current     = false;
      enteredRef.current  = false;
      progressRef.current = 0;
      superRef.current    = 0;
      setSkipping(false);   // restore normal back-card z-index
      setProgress(0);
      setSuperProgress(0);
      setIsInteracting(false);
    }

    if (isFront && !wasFront) {
      // back → front: rise animation just completed; enable interactivity.
      enteredRef.current = true;
      busyRef.current    = false;
    }
  }, [isFront]);

  /* ── Rise animation (back → front) ─────────────────────────── */
  useEffect(() => {
    if (!shouldRise) return;
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform  = "translate(0px, 0px) rotate(0deg)";
    // Complete on transitionend, with a fallback timer in case it never fires
    // (interrupted transition, prefers-reduced-motion, backgrounded tab) — otherwise
    // the deck would stay stuck in swipeInProgress with the buttons disabled.
    let done = false;
    const finish = () => { if (done) return; done = true; onRiseRef.current(); };
    el.addEventListener("transitionend", finish, { once: true });
    const fallback = window.setTimeout(finish, 550);
    return () => {
      el.removeEventListener("transitionend", finish);
      clearTimeout(fallback);
    };
  }, [shouldRise]);

  /* ── Fly out ────────────────────────────────────────────────── */
  const flyOut = useCallback((dir: AutoDir) => {
    const el = cardRef.current;
    if (!el || busyRef.current) return;
    busyRef.current    = true;
    enteredRef.current = false;
    el.style.transition = "transform 0.35s cubic-bezier(0.4, 0, 0.6, 1)";
    if (dir === "like") {
      el.style.transform = `translate(${FLY_DISTANCE_X}px, -30px) rotate(20deg)`;
    } else if (dir === "dislike") {
      el.style.transform = `translate(-${FLY_DISTANCE_X}px, -30px) rotate(-20deg)`;
    } else if (dir === "super") {
      // Super-like: card flies straight up while the heart spark plays behind it.
      el.style.transform = `translate(0px, -${FLY_DISTANCE_Y}px)`;
    } else {
      // Skip (auto-advance): recycle the top card to the bottom of the deck like a
      // dealt card — two phases synced with the 0.45s rise:
      //   1) peel up-right, staying on top;
      //   2) drop behind the rising card (skipping → zIndex 0) and arc down to the
      //      back slot position.
      el.style.transition = "transform 0.18s ease-out";
      el.style.transform  = "translate(64px, -18px) rotate(7deg)";
      skipTimerRef.current = window.setTimeout(() => {
        const el2 = cardRef.current;
        if (!el2) return;
        setSkipping(true);
        el2.style.transition = "transform 0.27s cubic-bezier(0.4, 0, 0.2, 1)";
        el2.style.transform  = `translate(${ENTER_X}px, ${ENTER_Y}px) rotate(${ENTER_ROT}deg)`;
      }, 180);
    }
    // Signal immediately — back slot starts rising in parallel with fly-out.
    onCommitRef.current(dir);
  }, []);

  /* ── Auto-swipe ─────────────────────────────────────────────── */
  useEffect(() => {
    if (!autoSwipe || !isFront) return;
    if (enteredRef.current) { flyOut(autoSwipe); return; }
    let rafId: number;
    const poll = () => {
      if (enteredRef.current) flyOut(autoSwipe);
      else rafId = requestAnimationFrame(poll);
    };
    rafId = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(rafId);
  }, [autoSwipe, isFront, flyOut]);

  /* ── Pointer handlers ───────────────────────────────────────── */
  const handleStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!enteredRef.current || busyRef.current) return;
    const pos = "touches" in e
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
      : { x: e.clientX, y: e.clientY };
    startRef.current = pos;
    deltaRef.current = { dx: 0, dy: 0 };
    setIsInteracting(true);
    if (cardRef.current) cardRef.current.style.transition = "none";
  }, []);

  const handleMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!startRef.current || !cardRef.current || busyRef.current) return;
    if ("touches" in e) e.preventDefault();
    const { x, y } = getEventPos(e);
    const rawDx = x - startRef.current.x;
    const rawDy = y - startRef.current.y;
    deltaRef.current = { dx: rawDx, dy: rawDy };
    const dx    = rawDx * 0.8;
    const dy    = rawDy * 0.5;
    const isUp  = rawDy < -40 && Math.abs(rawDy) > Math.abs(rawDx);
    const deg   = isUp ? 0 : (dx / 600) * -30;
    cardRef.current.style.transform = `translate(${dx}px, ${dy}px) rotate(${deg}deg)`;
    const p  = isUp ? 0 : clamp(dx / 100, -1, 1);
    const sp = isUp ? clamp(Math.abs(rawDy) / 80, 0, 1) : 0;
    progressRef.current = p;
    superRef.current    = sp;
    setProgress(p);
    setSuperProgress(sp);
  }, []);

  const handleEnd = useCallback(() => {
    if (!startRef.current || !cardRef.current) return;
    startRef.current = null;
    setIsInteracting(false);
    const el = cardRef.current;
    // Use the raw delta captured during the drag (matches handleMove's isUp test)
    // rather than re-parsing the applied transform string.
    const { dx, dy } = deltaRef.current;
    const isUp = dy < -40 && Math.abs(dy) > Math.abs(dx);
    const p  = progressRef.current;
    const sp = superRef.current;
    if (isUp && sp >= 0.8)  flyOut("super");
    else if (p >= 1)        flyOut("like");
    else if (p <= -1)       flyOut("dislike");
    else {
      el.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
      el.style.transform  = "translate(0px, 0px) rotate(0deg)";
      progressRef.current = 0;
      superRef.current    = 0;
      deltaRef.current    = { dx: 0, dy: 0 };
      setProgress(0);
      setSuperProgress(0);
    }
  }, [flyOut]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove, { passive: false });
    window.addEventListener("mouseup",   handleEnd);
    window.addEventListener("touchend",  handleEnd);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("mouseup",   handleEnd);
      window.removeEventListener("touchend",  handleEnd);
    };
  }, [handleMove, handleEnd]);

  const isStaticBack = !isFront && !shouldRise;

  return (
    <div
      ref={cardRef}
      onMouseDown={isFront ? handleStart : undefined}
      onTouchStart={isFront ? handleStart : undefined}
      style={{
        ...cardBaseStyle,
        // Skipping cards drop behind the rising card; otherwise front = 2, back = 1.
        zIndex: skipping ? 0 : isFront ? 2 : 1,
        cursor: isFront ? (isInteracting ? "grabbing" : "grab") : "default",
        touchAction: isFront ? "none" : "auto",
        willChange: "transform",
        pointerEvents: isFront ? "auto" : "none",
      }}
    >
      <CardFace
        card={card}
        cardIdx={cardIdx}
        scrimOpacity={isStaticBack ? 1 : 0}
        scrimTransition={shouldRise ? "opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1)" : "none"}
      >
        {isFront && <SwipeHint progress={progress} superProgress={superProgress} />}
      </CardFace>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   StaticBackCard — non-interactive card pinned at the back
   position, beneath both ping-pong slots (zIndex 0). At rest it
   sits directly behind the back slot (hidden). While the back slot
   rises to front, it is revealed so a card is always peeking —
   the deck never drops to a single visible card mid-swipe.
   Shows the "next-next" card, which becomes the new back after swap.
═══════════════════════════════════════════════════════ */

function StaticBackCard({ card, cardIdx }: { card: PromoCard; cardIdx: number }) {
  return (
    <div
      aria-hidden
      style={{
        ...cardBaseStyle,
        zIndex: 0,
        transform: `translate(${ENTER_X}px, ${ENTER_Y}px) rotate(${ENTER_ROT}deg)`,
        pointerEvents: "none",
      }}
    >
      {/* Always behind the deck, so the scrim stays fully on. */}
      <CardFace card={card} cardIdx={cardIdx} scrimOpacity={1} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Action Buttons
   Centered row with a 24px (--space-6) gap between each button.
═══════════════════════════════════════════════════════ */

interface ActionButtonsProps {
  onDislike: () => void;
  onLike:    () => void;
  onSuper:   () => void;
  disabled?: boolean;
}

function ActionButtons({ onDislike, onLike, onSuper, disabled }: ActionButtonsProps) {
  const btn = (bg: string, label: string, click: () => void, children: React.ReactNode) => (
    <motion.button
      type="button"
      aria-label={label}
      onClick={disabled ? undefined : click}
      whileHover={disabled ? {} : { scale: 1.1 }}
      whileTap={disabled ? {} : { scale: 0.92 }}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "var(--btn-padding-icon-sm, 10px)",
        borderRadius: "var(--radius-full, 999px)",
        background: bg,
        border: "none",
        cursor: disabled ? "default" : "pointer",
        flexShrink: 0,
        // No opacity change on disable — the buttons stay visually static so an
        // auto-swipe / skip never makes the thumbs / heart flicker.
      }}
    >
      {children}
    </motion.button>
  );

  return (
    // position/zIndex lift the buttons above the card layer so an animating card
    // (e.g. a skip tucking back) never paints over the thumbs / heart.
    <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", gap: "var(--space-2, 8px)", alignItems: "center", width: "100%" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: "var(--space-6, 24px)", width: "100%" }}>
        {btn("var(--color-brand-secondary-dim, rgba(36,36,35,0.06))", "Dislike", onDislike,
          <ThumbsDown size={24} color="var(--color-text-primary, #242423)" />)}
        {btn("var(--color-brand-primary, #be1d2c)", "Super like", onSuper,
          <Heart
            size={24}
            fill="var(--color-text-on-primary, #ffffff)"
            color="var(--color-text-on-primary, #ffffff)"
          />)}
        {btn("var(--color-brand-primary-dim, rgba(190,29,44,0.08))", "Like", onLike,
          <ThumbsUp size={24} color="var(--color-brand-primary, #be1d2c)" />)}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Reward Screen
═══════════════════════════════════════════════════════ */

interface RewardScreenProps {
  creditsEarned: number;
  onClose?:      () => void;
  renderInput?:  React.ReactNode;
}

function RewardScreen({ creditsEarned, onClose, renderInput }: RewardScreenProps) {
  // Delay the confetti burst by 1s after the reward screen appears, then let it
  // play a single burst before unmounting (the SMIL loop would otherwise repeat).
  const [confetti, setConfetti] = useState(false);
  useEffect(() => {
    const show = setTimeout(() => setConfetti(true), 1000);
    const hide = setTimeout(() => setConfetti(false), 1000 + 3200);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, []);

  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      style={{ display: "flex", flexDirection: "column", gap: "var(--space-4, 16px)", width: "100%" }}
    >
      <div style={{
        position: "relative",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: "var(--space-6, 24px)",
        background: "var(--color-brand-secondary-dim, rgba(36,36,35,0.06))",
        borderRadius: "var(--radius-2xl, 12px)",
        padding: "var(--space-3, 12px)",
        // 372px is the Figma-specified minimum height for this panel.
        minHeight: 372,
        overflow: "hidden",
      }}>
        <RewardConfetti active={confetti} />

        <div style={{
          position: "relative", zIndex: 10,
          display: "flex", flexDirection: "column",
          alignItems: "center",
          gap: "var(--space-6, 24px)",
          padding: "var(--space-4, 16px) var(--space-10, 40px)",
          width: "100%",
          // 405px is the Figma-specified max-width for the reward content.
          maxWidth: 405,
        }}>
          <HSEmblem color="brand" height={49} />

          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2, 8px)", alignItems: "center", textAlign: "center", width: "100%" }}>
            <p style={{
              margin: 0,
              fontFamily: "var(--font-family-heading, 'Stack Sans Text', serif)",
              fontSize: "var(--font-size-h5, 18px)",
              fontWeight: "var(--font-weight-h5, 400)" as React.CSSProperties["fontWeight"],
              color: "var(--color-text-primary, #242423)",
              // No --line-height-h5 token yet; raw value preserved from Figma spec.
              lineHeight: "28px",
            }}>
              You're All Caught Up!
            </p>
            <p style={{
              margin: 0,
              fontSize: "var(--font-size-body-15, 15px)",
              fontWeight: "var(--font-weight-body-15, 400)" as React.CSSProperties["fontWeight"],
              color: "var(--color-text-secondary, #6e6d6a)",
              // No --line-height-body token yet; raw value preserved from Figma spec.
              lineHeight: "20px",
            }}>
              You've officially earned{" "}
              <strong style={{
                color: "var(--color-text-primary, #242423)",
                fontWeight: "var(--font-weight-label-sb-15, 600)" as React.CSSProperties["fontWeight"],
              }}>
                {creditsEarned} Heart Credits
              </strong>
              {" "}to spend on your next masterpiece.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={onClose}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              background: "var(--color-text-primary, #242423)",
              color: "var(--color-text-on-primary, #ffffff)",
              border: "none",
              borderRadius: "var(--radius-full, 999px)",
              height: "var(--space-8, 32px)",
              padding: "var(--btn-padding-default, 0px 16px)",
              fontSize: "var(--font-size-label-15, 15px)",
              fontWeight: "var(--font-weight-label-15, 500)" as React.CSSProperties["fontWeight"],
              cursor: "pointer",
              display: "flex", alignItems: "center",
            }}
          >
            Close
          </motion.button>
        </div>
      </div>

      {renderInput && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          {renderInput}
        </motion.div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   StampyPromotions  (main export)
═══════════════════════════════════════════════════════ */

export function StampyPromotions({
  cards,
  swipesUntilReward = 15,
  creditsEarned     = 20,
  autoAdvanceSec    = 5,
  onSwipe,
  onClose,
  renderInput,
  style,
  className,
}: StampyPromotionsProps) {
  markUsed("StampyPromotions");
  const allCards = (cards && cards.length > 0) ? cards : DEMO_CARDS;
  const n        = allCards.length;

  // swipeCount drives which slot is front (even = slot-a, odd = slot-b).
  const [swipeCount,      setSwipeCount]      = useState(0);
  const [swipes,          setSwipes]          = useState(0);
  // swipesUntilReward <= 0 means "no swipes required" → open straight on the reward.
  const [phase,           setPhase]           = useState<"swipe" | "reward">(swipesUntilReward <= 0 ? "reward" : "swipe");
  const [progress,        setProgress]        = useState(0);
  const [autoSwipe,       setAutoSwipe]       = useState<AutoDir | null>(null);
  const [superTrigger,    setSuperTrigger]    = useState(0);
  const [swipeInProgress, setSwipeInProgress] = useState(false);
  const pendingDirRef = useRef<AutoDir | null>(null);

  const rafRef     = useRef<number | null>(null);
  const timerRef   = useRef<number | null>(null);
  const versionRef = useRef(0);

  /* ── Progress bar timer — resets after each completed swipe ─── */
  useEffect(() => {
    if (phase !== "swipe") return;
    const ver = ++versionRef.current;
    timerRef.current = null;
    setProgress(0);
    setAutoSwipe(null);
    const duration = autoAdvanceSec * 1000;
    // autoAdvanceSec <= 0 disables auto-advance (manual swipes only) and avoids /0 → NaN.
    if (duration <= 0) return;
    let fired = false;
    const tick = (now: number) => {
      if (ver !== versionRef.current) return;
      if (!timerRef.current) timerRef.current = now;
      const p = Math.min((now - timerRef.current) / duration, 1);
      setProgress(p);
      if (p >= 1 && !fired) { fired = true; setAutoSwipe("skip"); return; }
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [swipeCount, phase, autoAdvanceSec]);

  /* ── Slot assignments ───────────────────────────────────────── */
  // Even swipeCount → slot-a is front, slot-b is back. Odd → reversed.
  const frontIsA = swipeCount % 2 === 0;
  const idxA     = (frontIsA ? swipeCount       : swipeCount + 1) % n;
  const idxB     = (frontIsA ? swipeCount + 1   : swipeCount    ) % n;
  const cardA    = allCards[idxA];
  const cardB    = allCards[idxB];
  // Backdrop card sitting behind the deck — the card that becomes the new back after this swipe.
  const idxStatic  = (swipeCount + 2) % n;
  const cardStatic = allCards[idxStatic];

  /* ── Front slot commits a swipe → start rise on back slot ──── */
  const handleSwipeCommit = useCallback((dir: AutoDir) => {
    pendingDirRef.current = dir;
    // Fire the heart-spark the instant the super-like is committed (card starts
    // flying up), so the animation feels connected to the gesture — not delayed.
    if (dir === "super") setSuperTrigger(t => t + 1);
    setSwipeInProgress(true);
    setAutoSwipe(null);
  }, []);

  /* ── Back slot rise completes → advance state ───────────────── */
  const handleRiseComplete = useCallback(() => {
    const dir = pendingDirRef.current;
    pendingDirRef.current = null;

    // A "skip" is an auto-advance the user didn't choose: recycle the card to the
    // back of the deck without reporting it or counting it toward the reward.
    if (dir === "skip" || dir == null) {
      setSwipeCount(c => c + 1);
      setSwipeInProgress(false);
      return;
    }

    onSwipe?.(allCards[swipeCount % n], dir);
    const next = swipes + 1;
    setSwipes(next);
    if (next >= swipesUntilReward) setPhase("reward");
    else                          setSwipeCount(c => c + 1);
    setSwipeInProgress(false);
  }, [allCards, swipeCount, n, swipes, swipesUntilReward, onSwipe]);

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%", ...style }} className={className}>
      <AnimatePresence mode="wait">
        {phase === "swipe" ? (
          <motion.div
            key="swipe"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              position: "relative",
              background: "var(--color-brand-secondary-dim, rgba(36,36,35,0.06))",
              borderRadius: "var(--radius-2xl, 12px)",
              // Extra bottom padding so the action buttons aren't against the edge.
              padding: "var(--space-3, 12px) var(--space-3, 12px) var(--space-5, 20px)",
              display: "flex", flexDirection: "column",
              gap: "var(--space-2, 8px)",
              alignItems: "center",
              width: "100%",
              overflow: "hidden",
            }}
          >
            {/* fillTransition="none" — value is driven per-frame via RAF, so a CSS
                transition would make the bar lag behind the auto-swipe. */}
            <Prg value={progress * 100} fillTransition="none" style={{ flexShrink: 0, width: "100%" }} />

            <p style={{
              margin: 0,
              fontSize: "var(--font-size-label-15, 15px)",
              fontWeight: "var(--font-weight-label-15, 500)" as React.CSSProperties["fontWeight"],
              color: "var(--color-text-primary, #242423)",
              textAlign: "center",
              // No --line-height-body token yet; raw value preserved from Figma spec.
              lineHeight: "20px",
            }}>
              While that's loading, swipe through some cards so I can get a feel for what you like.
            </p>

            <div style={{ position: "relative", width: STAGE_W, height: STAGE_H, flexShrink: 0 }}>
              {/* Static backdrop card — always peeking behind the two animating slots. */}
              <StaticBackCard card={cardStatic} cardIdx={idxStatic} />
              {/* Slot B rendered first in DOM (lower zIndex = visually behind). */}
              <CardSlot
                key="slot-b"
                card={cardB}
                cardIdx={idxB}
                isFront={!frontIsA}
                shouldRise={swipeInProgress && frontIsA}
                autoSwipe={!frontIsA ? autoSwipe : null}
                onSwipeCommit={handleSwipeCommit}
                onRiseComplete={handleRiseComplete}
              />
              <CardSlot
                key="slot-a"
                card={cardA}
                cardIdx={idxA}
                isFront={frontIsA}
                shouldRise={swipeInProgress && !frontIsA}
                autoSwipe={frontIsA ? autoSwipe : null}
                onSwipeCommit={handleSwipeCommit}
                onRiseComplete={handleRiseComplete}
              />
              {/* Heart spark plays behind the front card (z1), revealed as it flies up. */}
              <SuperLikeHearts trigger={superTrigger} />
            </div>

            <ActionButtons
              onDislike={() => { if (!autoSwipe && !swipeInProgress) setAutoSwipe("dislike"); }}
              onLike={   () => { if (!autoSwipe && !swipeInProgress) setAutoSwipe("like");    }}
              onSuper={  () => { if (!autoSwipe && !swipeInProgress) setAutoSwipe("super");   }}
              disabled={!!autoSwipe || swipeInProgress}
            />
          </motion.div>
        ) : (
          <motion.div key="reward" style={{ width: "100%" }}>
            <RewardScreen creditsEarned={creditsEarned} onClose={onClose} renderInput={renderInput} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
