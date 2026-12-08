import React from "react";
import { ChevronLeft, Menu, Search, SlidersHorizontal } from "lucide-react";
import { DocPage, DocSection } from "../components/docs/doc-page";
import { Preview } from "../components/docs/doc-preview";
import { PropsTable } from "../components/docs/doc-props-table";
import { Callout } from "../components/docs/doc-callout";
import { Acc } from "../components/ui/hs-acc";
import { HSLockup } from "../components/ui/hs-logo";
import { MenuDrawer } from "../components/ui/hs-menu-drawer";
import { MenuRow } from "../components/ui/hs-menu-row";
import { MenuBanner } from "../components/ui/hs-menu-banner";
import { OccasionThumb } from "../components/ui/hs-occasion-thumb";
import { FilterChip } from "../components/ui/hs-filter-chip";
import { ListingCrossLink } from "../components/ui/hs-listing-cross-link";
import { FloatingTab, FloatingTabBar, FloatingTabIcon } from "../components/ui/hs-floating-tab-bar";
/* Docs only: card art standing in for the CMS images an app passes in. */
import c125 from "../../assets/deck/card-125.webp";
import c126 from "../../assets/deck/card-126.webp";
import c127 from "../../assets/deck/card-127.webp";
import c128 from "../../assets/deck/card-128.webp";
import c129 from "../../assets/deck/card-129.webp";
import c130 from "../../assets/deck/card-130.webp";
import c131 from "../../assets/deck/card-131.webp";
import c132 from "../../assets/deck/card-132.webp";
import c133 from "../../assets/deck/card-133.webp";
import c134 from "../../assets/deck/card-134.webp";

/* ═══════════════════════════════════════════════════════════════════════════
   Demo data. The occasion list, the two drill-downs and the counts are the
   ones on the mobile boards (Mega menu by occasion, Dec 2026).
   ═══════════════════════════════════════════════════════════════════════════ */

const ART = [c125, c126, c127, c128, c129, c130, c131, c132, c133, c134];

interface Occasion { id: string; label: string; image: string; product?: boolean }

const OCCASIONS: Occasion[] = [
  { id: "holiday", label: "Holiday", image: c125 },
  { id: "birthday", label: "Birthday", image: c126 },
  { id: "wedding", label: "Wedding", image: c127 },
  { id: "baby", label: "Baby", image: c128 },
  { id: "graduation", label: "Graduation", image: c129 },
  { id: "greeting-cards", label: "Greeting Cards", image: c130, product: true },
  { id: "invitations", label: "Invitations", image: c131, product: true },
  { id: "photo-cards", label: "Photo Cards", image: c132, product: true },
  { id: "collections", label: "Collections", image: c133, product: true },
];

interface Shelf { title: string; count: string; all: string; items: string[] }

const SHELVES: Record<string, Shelf[]> = {
  holiday: [
    { title: "Send a card", count: "642 cards", all: "All holiday cards", items: ["Christmas", "Thanksgiving", "Hanukkah", "Kwanzaa", "New Year"] },
    { title: "Host the party", count: "58 invitations", all: "All holiday invitations", items: ["Christmas party", "Holiday party", "Hanukkah", "New Year's Eve", "Cookie swap"] },
  ],
  birthday: [
    { title: "Send a card", count: "1,914 cards", all: "All birthday cards", items: ["For her", "For him", "For kids", "For friends", "Milestone ages"] },
    { title: "Host the party", count: "80 invitations", all: "All birthday invitations", items: ["Kids' party", "Teen party", "Adult milestone", "Garden party"] },
  ],
  wedding: [
    /* Wedding has no invitations shelf on the board: empty shelves are hidden. */
    { title: "Send a card", count: "179 cards", all: "All wedding cards", items: ["Congratulations", "Engagement", "Bridal shower", "Anniversary"] },
  ],
};

const shelvesFor = (o: Occasion): Shelf[] =>
  SHELVES[o.id] ?? [
    { title: "Send a card", count: "", all: `All ${o.label.toLowerCase()}`, items: ["Popular", "New this week", "Funny", "Heartfelt"] },
  ];

/* ═══════════════════════════════════════════════════════════════════════════
   Demo chrome: a phone-sized frame. It carries a transform, so the floating
   tab bar (position: fixed) and the contained drawer pin to it rather than
   to the docs page. An app needs none of this.
   ═══════════════════════════════════════════════════════════════════════════ */

function PhoneFrame({ height = 760, children }: {
  height?: number;
  children: (frame: HTMLElement | null) => React.ReactNode;
}) {
  const [frame, setFrame] = React.useState<HTMLDivElement | null>(null);
  return (
    <div
      ref={setFrame}
      style={{
        position: "relative",
        transform: "translateZ(0)",
        width: 390,
        maxWidth: "100%",
        height,
        overflow: "hidden",
        borderRadius: 40,
        border: "8px solid var(--color-brand-secondary)",
        background: "var(--color-bg-main)",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      {children(frame)}
    </div>
  );
}

const iconBtn: React.CSSProperties = {
  appearance: "none", border: 0, background: "none", color: "var(--color-text-primary)",
  width: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center",
  borderRadius: "var(--radius-full)", cursor: "pointer",
};

const scrollRow: React.CSSProperties = {
  display: "flex", gap: "var(--space-2)", overflowX: "auto", padding: "0 var(--space-4)",
  scrollbarWidth: "none",
};

const sectionLabel: React.CSSProperties = {
  margin: "var(--space-5) var(--space-4) var(--space-2)", fontSize: "var(--font-size-label-12)",
  fontWeight: "var(--font-weight-semibold)" as React.CSSProperties["fontWeight"], letterSpacing: "0.06em",
  textTransform: "uppercase", color: "var(--color-text-secondary)",
};

/* ── The drawer's two levels, shared by the walkthrough and the drawer demo ── */

function DrawerFirstLevel({ onOpen }: { onOpen: (o: Occasion) => void }) {
  return (
    <>
      <MenuRow variant="section" label="Occasions" />
      {OCCASIONS.filter(o => !o.product).map((o, i, all) => (
        <MenuRow key={o.id} label={o.label} thumbnail={o.image} onClick={() => onOpen(o)} divider={i < all.length - 1} />
      ))}
      <MenuRow variant="section" label="Shop by product" />
      {OCCASIONS.filter(o => o.product).map((o, i, all) => (
        <MenuRow key={o.id} label={o.label} thumbnail={o.image} onClick={() => onOpen(o)} divider={i < all.length - 1} />
      ))}
    </>
  );
}

function DrawerSecondLevel({ occasion, onPick }: { occasion: Occasion; onPick: (title: string) => void }) {
  return (
    <>
      <MenuBanner title={occasion.label} image={occasion.image} imagePosition="50% 30%" onClick={() => onPick(`${occasion.label} cards`)} />
      {shelvesFor(occasion).map(shelf => (
        <React.Fragment key={shelf.title}>
          <MenuRow variant="section" label={shelf.title} count={shelf.count} />
          <MenuRow variant="all" label={shelf.all} onClick={() => onPick(shelf.all.replace(/^All /, ""))} />
          {shelf.items.map((item, i) => (
            <MenuRow key={item} variant="sub" label={item} onClick={() => onPick(item)} divider={i < shelf.items.length - 1} />
          ))}
        </React.Fragment>
      ))}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   1. The boards, rebuilt from the library alone
   ═══════════════════════════════════════════════════════════════════════════ */

type Screen = { name: "home" } | { name: "listing"; title: string };

const LISTING_CHIPS = ["All", "For her", "For him", "For kids", "For friends"];

function Walkthrough() {
  const [screen, setScreen] = React.useState<Screen>({ name: "home" });
  const [open, setOpen] = React.useState(false);
  const [level, setLevel] = React.useState<Occasion | null>(null);
  const [chip, setChip] = React.useState("All");
  const [tab, setTab] = React.useState("forYou");

  const openMenu = () => { setLevel(null); setOpen(true); };
  const pick = (title: string) => {
    setOpen(false);
    /* Arriving from a shelf such as "For her" lands with that chip on. */
    setChip(LISTING_CHIPS.find(c => c.toLowerCase() === title.toLowerCase()) ?? "All");
    setScreen({ name: "listing", title: title.charAt(0).toUpperCase() + title.slice(1) });
    setTab("discover");
  };

  return (
    <PhoneFrame>
      {frame => (
        <>
          <div style={{ position: "absolute", inset: 0, overflowY: "auto", paddingBottom: 104 }}>
            {screen.name === "home" ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", padding: "var(--space-3) var(--space-3) 0" }}>
                  <button type="button" style={iconBtn} onClick={openMenu} aria-label="Open menu"><Menu size={22} /></button>
                  <HSLockup height={22} />
                  <button type="button" style={{ ...iconBtn, marginLeft: "auto" }} aria-label="Search"><Search size={20} /></button>
                </div>
                <h2 style={{ margin: "var(--space-4) var(--space-4) 0", fontFamily: "var(--font-family-heading)", fontSize: "var(--font-size-h3-sm)", lineHeight: "var(--line-height-h3-sm)", fontWeight: 500, color: "var(--color-text-primary)" }}>
                  Cards for every occasion
                </h2>
                <div style={sectionLabel}>Shop by occasion</div>
                <div style={scrollRow}>
                  {OCCASIONS.filter(o => !o.product).map(o => (
                    <OccasionThumb key={o.id} label={o.label} image={o.image} onClick={() => pick(`${o.label} cards`)} />
                  ))}
                </div>
                <div style={sectionLabel}>Shop by product</div>
                <div style={scrollRow}>
                  {OCCASIONS.filter(o => o.product).map(o => (
                    <FilterChip key={o.id} label={o.label} onClick={() => pick(o.label)} />
                  ))}
                </div>
                <div style={{ margin: "var(--space-6) var(--space-4) 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
                  {ART.slice(4, 8).map(src => (
                    <img key={src} src={src} alt="" style={{ width: "100%", aspectRatio: "5 / 7", objectFit: "cover", borderRadius: "var(--radius-2xl)" }} />
                  ))}
                </div>
              </>
            ) : (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-1)", padding: "var(--space-3) var(--space-3) 0" }}>
                  <button type="button" style={iconBtn} onClick={() => { setScreen({ name: "home" }); setTab("forYou"); }} aria-label="Back"><ChevronLeft size={22} /></button>
                  <span style={{ fontFamily: "var(--font-family-heading)", fontSize: "var(--font-size-h5)", fontWeight: 500, color: "var(--color-text-primary)" }}>{screen.title}</span>
                  <button type="button" style={{ ...iconBtn, marginLeft: "auto" }} aria-label="Search"><Search size={20} /></button>
                </div>
                <h2 style={{ margin: "var(--space-3) var(--space-4) 0", fontFamily: "var(--font-family-heading)", fontSize: "var(--font-size-h3-sm)", lineHeight: "var(--line-height-h3-sm)", fontWeight: 500, color: "var(--color-text-primary)" }}>
                  {screen.title}
                </h2>
                <div style={{ margin: "var(--space-0-5) var(--space-4) var(--space-3)", fontSize: "var(--font-size-body-13)", color: "var(--color-text-secondary)" }}>1,914 designs</div>
                <div style={scrollRow}>
                  {LISTING_CHIPS.map(c => (
                    <FilterChip key={c} label={c} selected={chip === c} onClick={() => setChip(c)} />
                  ))}
                </div>
                <div style={{ ...scrollRow, padding: "var(--space-2) var(--space-4) var(--space-3)", borderBottom: "1px solid var(--color-element-subtle)" }}>
                  <FilterChip label="Filters" icon={<SlidersHorizontal />} count={chip === "All" ? 0 : 1} />
                  <FilterChip label="Style" />
                  <FilterChip label="Photo" />
                  <FilterChip label="Sort" />
                </div>
                <div style={{ margin: "var(--space-4) var(--space-4) var(--space-6)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
                  {ART.map(src => (
                    <img key={src} src={src} alt="" style={{ width: "100%", aspectRatio: "5 / 7", objectFit: "cover", borderRadius: "var(--radius-2xl)" }} />
                  ))}
                </div>
                <ListingCrossLink
                  question={/invitation/i.test(screen.title) ? "Looking for birthday cards?" : "Looking for birthday invitations?"}
                  action={/invitation/i.test(screen.title) ? "See 1,914 birthday cards" : "See 80 birthday invitations"}
                  href="#"
                  onClick={e => {
                    e.preventDefault();
                    pick(/invitation/i.test(screen.title) ? "Birthday cards" : "Birthday invitations");
                  }}
                />
              </>
            )}
          </div>

          <FloatingTabBar>
            <FloatingTab label="For You" icon={<FloatingTabIcon name="forYou" />} current={tab === "forYou"} onClick={() => { setTab("forYou"); setScreen({ name: "home" }); }} />
            <FloatingTab label="Discover" icon={<FloatingTabIcon name="discover" />} current={tab === "discover"} onClick={openMenu} />
            <FloatingTab label="Creation" icon={<FloatingTabIcon name="creation" />} current={tab === "creation"} onClick={() => setTab("creation")} />
            <FloatingTab label="Profile" icon={<FloatingTabIcon name="profile" />} current={tab === "profile"} onClick={() => setTab("profile")} />
          </FloatingTabBar>

          <MenuDrawer
            open={open}
            onClose={() => setOpen(false)}
            container={frame}
            title={level ? level.label : <HSLockup height={22} />}
            label={level ? level.label : "Menu"}
            onBack={level ? () => setLevel(null) : undefined}
            contentKey={level?.id ?? "root"}
          >
            {level
              ? <DrawerSecondLevel occasion={level} onPick={pick} />
              : <DrawerFirstLevel onOpen={setLevel} />}
          </MenuDrawer>
        </>
      )}
    </PhoneFrame>
  );
}

const WALKTHROUGH_CODE = `import {
  MenuDrawer, MenuRow, MenuBanner, OccasionThumb, FilterChip,
  ListingCrossLink, FloatingTabBar, FloatingTab, FloatingTabIcon, HSLockup,
} from "@heartstampxo/design-system";

// The drawer. One mount; the level you are on goes in as children.
<MenuDrawer
  open={open}
  onClose={close}
  title={occasion ? occasion.label : <HSLockup height={22} />}
  onBack={occasion ? () => setOccasion(null) : undefined}
  contentKey={occasion?.id ?? "root"}     // replays the slide between levels
>
  {occasion ? (
    <>
      <MenuBanner title={occasion.label} image={occasion.banner} href={occasion.href} />
      <MenuRow variant="section" label="Send a card" count="1,914 cards" />
      <MenuRow variant="all" label="All birthday cards" href="/birthday-cards" />
      <MenuRow variant="sub" label="For her" href="/birthday-cards/for-her" />
      <MenuRow variant="sub" label="Milestone ages" href="/birthday-cards/milestone" divider={false} />
    </>
  ) : (
    occasions.map(o => (
      <MenuRow key={o.id} label={o.label} thumbnail={o.thumb} onClick={() => setOccasion(o)} />
    ))
  )}
</MenuDrawer>

// Home: the occasion row
<OccasionThumb label="Birthday" image={thumb} href="/birthday-cards" />

// Listing: chips, and the way to the other product at the end
<FilterChip label="All" selected={filter === "all"} onClick={() => setFilter("all")} />
<FilterChip label="Filters" icon={<SlidersHorizontal />} count={applied} onClick={openFilters} />
<ListingCrossLink
  question="Looking for birthday invitations?"
  action="See 80 birthday invitations"
  href="/birthday-invitations"
/>

// The bottom navigation, once, near the root
<FloatingTabBar>
  <FloatingTab label="For You" icon={<FloatingTabIcon name="forYou" />} href="/" current />
  <FloatingTab label="Discover" icon={<FloatingTabIcon name="discover" />} onClick={openMenu} />
  <FloatingTab label="Creation" icon={<FloatingTabIcon name="creation" />} href="/drafts" />
  <FloatingTab label="Profile" icon={<FloatingTabIcon name="profile" />} onClick={openAccount} />
</FloatingTabBar>`;

/* ═══════════════════════════════════════════════════════════════════════════
   2. The drawer on its own
   ═══════════════════════════════════════════════════════════════════════════ */

function DrawerDemo() {
  const [open, setOpen] = React.useState(true);
  const [level, setLevel] = React.useState<Occasion | null>(OCCASIONS[1]);
  const btn: React.CSSProperties = {
    appearance: "none", border: "1px solid var(--border)", background: "var(--color-bg-main)", color: "var(--fg)",
    borderRadius: "var(--radius-full)", padding: "6px 12px", fontSize: 12, cursor: "pointer",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-3)" }}>
      <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", justifyContent: "center" }}>
        <button type="button" style={btn} onClick={() => { setLevel(null); setOpen(true); }}>Open, first level</button>
        <button type="button" style={btn} onClick={() => { setLevel(OCCASIONS[1]); setOpen(true); }}>Open, second level</button>
        <button type="button" style={btn} onClick={() => setOpen(false)}>Closed</button>
      </div>
      <PhoneFrame height={640}>
        {frame => (
          <>
            <div style={{ padding: "var(--space-6)", color: "var(--color-text-secondary)", fontSize: 13 }}>
              The page under the drawer. Tap the dimmed area, the close button or press Escape to close it.
            </div>
            <MenuDrawer
              open={open}
              onClose={() => setOpen(false)}
              container={frame}
              title={level ? level.label : <HSLockup height={22} />}
              label={level ? level.label : "Menu"}
              onBack={level ? () => setLevel(null) : undefined}
              contentKey={level?.id ?? "root"}
            >
              {level
                ? <DrawerSecondLevel occasion={level} onPick={() => setOpen(false)} />
                : <DrawerFirstLevel onOpen={setLevel} />}
            </MenuDrawer>
          </>
        )}
      </PhoneFrame>
    </div>
  );
}

/* ── Shared demo surfaces ────────────────────────────────────────────────── */

const stateLabel: React.CSSProperties = {
  fontSize: 11, color: "var(--muted-fg)", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 6,
};

function State({ label, width, children }: { label: string; width?: number; children: React.ReactNode }) {
  return (
    <div style={{ width, minWidth: 0 }}>
      <div style={stateLabel}>{label}</div>
      {children}
    </div>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: 344, maxWidth: "100%", padding: "var(--space-2) var(--space-4) var(--space-4)", background: "var(--color-bg-main)", borderRadius: "var(--radius-2xl)", border: "1px solid var(--border)" }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Page
   ═══════════════════════════════════════════════════════════════════════════ */

export function PageMobileMenu() {
  const [tabsHidden, setTabsHidden] = React.useState(false);

  return (
    <DocPage
      title="Mobile Menu"
      subtitle="The pieces of the mobile mega menu: a drawer that slides in from the left, rows in four styles, the occasion banner, round occasion thumbnails, filter chips, the link to the other product at the end of a listing, and the floating bottom navigation from the iOS handoff. They pair with WebsiteNavV2 on phones. Desktop keeps its own panel."
    >
      <DocSection
        title="The boards, rebuilt"
        desc="Every screen on the mobile boards, made only from this library. Tap the menu button or Discover to open the drawer, pick an occasion to drill in, then pick a shelf to land on its listing. Filter with the chips and use the link at the end of the list to cross to invitations."
      >
        <Preview title="Mobile mega menu" code={WALKTHROUGH_CODE} height={820} canvasBg="var(--color-bg-editor)">
          <Walkthrough />
        </Preview>
      </DocSection>

      <DocSection
        title="Menu Drawer"
        desc="360px wide, never more than the screen less 32px, rounded on its right side, over a dimmed page. The header has a back button, a title and a close button. On the first level pass the lockup as the title and no onBack. Change contentKey when the level changes and the new level slides in, from the right going in and from the left coming back."
      >
        <Preview title="MenuDrawer" height={760} canvasBg="var(--color-bg-editor)" code={`import { MenuDrawer, MenuRow, HSLockup } from "@heartstampxo/design-system";

<MenuDrawer
  open={open}
  onClose={() => setOpen(false)}
  title={level ? level.label : <HSLockup height={22} />}
  onBack={level ? () => setLevel(null) : undefined}
  contentKey={level?.id ?? "root"}
>
  {/* the rows of the level you are on */}
</MenuDrawer>`}>
          <DrawerDemo />
        </Preview>
        <Acc
          multiple
          items={[
            {
              title: "Props",
              content: (
                <PropsTable props={[
                  { name: "open", type: "boolean", desc: "Whether the drawer is showing. It stays mounted while closed so it can slide out, and is inert while closed." },
                  { name: "onClose", type: "() => void", desc: "Called by the close button, the dimmed page and Escape." },
                  { name: "title", type: "ReactNode", desc: "The header title. A string such as \"Birthday\", or the brand lockup on the first level." },
                  { name: "onBack", type: "() => void", desc: "Shows the back button. Leave it out on the first level." },
                  { name: "backLabel", type: "string", def: "\"Back\"", desc: "Back button text. Shown beside the arrow when there is no title, otherwise read out to screen readers only." },
                  { name: "closeLabel", type: "string", def: "\"Close menu\"", desc: "Accessible name of the close button." },
                  { name: "label", type: "string", def: "\"Menu\"", desc: "Accessible name of the drawer. Falls back to the title when it is a string." },
                  { name: "contentKey", type: "string", desc: "Identifies the level shown. Change it when the user drills in or out and the new level slides in." },
                  { name: "width", type: "number", def: "360", desc: "Panel width in px." },
                  { name: "container", type: "HTMLElement | null", desc: "Render inside this element instead of the page body. For previews and prototypes only." },
                  { name: "insetTop", type: "number", def: "0", desc: "Extra space above the header, for a status bar in a device frame." },
                  { name: "zIndex", type: "number", def: "1000", desc: "Stacking order." },
                ]} />
              ),
            },
            {
              title: "States",
              content: (
                <Callout variant="info">
                  <strong>Closed</strong>: off screen to the left, page not dimmed, nothing inside can be focused.{" "}
                  <strong>Open, first level</strong>: lockup as title, close button only.{" "}
                  <strong>Open, deeper level</strong>: back arrow, level title, close button.{" "}
                  Opening moves focus into the drawer and closing returns it to whatever opened it. The slide and the
                  level change are switched off when the user asks for reduced motion.
                </Callout>
              ),
            },
          ]}
        />
      </DocSection>

      <DocSection
        title="Menu Row"
        desc="One component, four styles. Section headers are uppercase with an optional count. Main rows open the next level: medium weight, chevron, optional round thumbnail. Sub rows are leaf links: regular weight, no chevron. The All row is the shortcut to the full listing, in the brand colour. Rows are links with href and buttons without."
      >
        <Preview title="MenuRow" height={600} canvasBg="var(--color-bg-editor)" code={`import { MenuRow } from "@heartstampxo/design-system";

<MenuRow variant="section" label="Send a card" count="1,914 cards" />
<MenuRow variant="all" label="All birthday cards" href="/birthday-cards" />
<MenuRow variant="main" label="Birthday" thumbnail={thumb} onClick={openBirthday} />
<MenuRow variant="sub" label="For her" href="/birthday-cards/for-her" />
<MenuRow variant="sub" label="Milestone ages" href="/birthday-cards/milestone" divider={false} />`}>
          <div style={{ display: "flex", gap: "var(--space-6)", flexWrap: "wrap", justifyContent: "center" }}>
            <State label="The four styles">
              <Panel>
                <MenuRow variant="section" label="Send a card" count="1,914 cards" />
                <MenuRow variant="all" label="All birthday cards" onClick={() => {}} />
                <MenuRow variant="main" label="Birthday" thumbnail={c126} onClick={() => {}} />
                <MenuRow variant="main" label="Greeting Cards" onClick={() => {}} />
                <MenuRow variant="sub" label="For her" onClick={() => {}} />
                <MenuRow variant="sub" label="Thank you" thumbnail={c130} onClick={() => {}} divider={false} />
              </Panel>
            </State>
            <State label="States">
              <Panel>
                <MenuRow variant="section" label="Shop by product" />
                <MenuRow variant="main" label="Default" onClick={() => {}} />
                <MenuRow variant="main" label="Current page" current onClick={() => {}} />
                <MenuRow variant="main" label="Disabled" disabled onClick={() => {}} />
                <MenuRow variant="sub" label="With a value" count="New" onClick={() => {}} />
                <MenuRow variant="sub" label="Last row, no divider" onClick={() => {}} divider={false} />
              </Panel>
            </State>
          </div>
        </Preview>
        <Acc
          multiple
          items={[
            {
              title: "Props",
              content: (
                <PropsTable props={[
                  { name: "variant", type: "\"section\" | \"main\" | \"sub\" | \"all\"", def: "\"main\"", desc: "Which of the four styles." },
                  { name: "label", type: "ReactNode", desc: "The row's text." },
                  { name: "count", type: "ReactNode", desc: "Section rows: the count after the label, already worded, such as \"1,914 cards\". Main and sub rows: a quiet value on the right." },
                  { name: "thumbnail", type: "string", desc: "Image URL for a 40px round thumbnail. Main and sub rows." },
                  { name: "href", type: "string", desc: "Makes the row a link. Without it the row is a button." },
                  { name: "onClick", type: "(e) => void", desc: "Click handler." },
                  { name: "divider", type: "boolean", def: "true", desc: "The hairline under main and sub rows. Turn it off on the last row of a list." },
                  { name: "current", type: "boolean", desc: "Marks the row as the current page, in the brand colour." },
                  { name: "disabled", type: "boolean", desc: "Greys the row out and stops it reacting." },
                ]} />
              ),
            },
            {
              title: "States",
              content: (
                <Callout variant="info">
                  Interactive rows have hover (a light fill, on devices that hover), pressed (a slightly darker fill),
                  focus (a brand ring for keyboard users), current and disabled. The All row underlines on hover and
                  takes a faint brand fill when pressed. Section rows are headings and do not react.
                </Callout>
              ),
            },
          ]}
        />
      </DocSection>

      <DocSection
        title="Menu Banner"
        desc="The mobile category banner, shown at the top of an occasion's second level. Rounded art with the occasion's name in white over a dark fade, so it reads on any picture. With href or onClick it links to the occasion's page."
      >
        <Preview title="MenuBanner" height={420} canvasBg="var(--color-bg-editor)" code={`import { MenuBanner } from "@heartstampxo/design-system";

<MenuBanner title="Holiday" image={banner} href="/holiday-cards" />
<MenuBanner title="Birthday" subtitle="1,914 designs" image={banner} imagePosition="50% 30%" />
<MenuBanner title="Graduation" />            // no art yet
<MenuBanner title="Wedding" loading />       // art on its way`}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 328px))", gap: "var(--space-5)", justifyContent: "center", width: "100%" }}>
            <State label="With art, as a link"><MenuBanner title="Holiday" image={c125} imagePosition="50% 30%" onClick={() => {}} /></State>
            <State label="With a second line"><MenuBanner title="Birthday" subtitle="1,914 designs" image={c126} imagePosition="50% 20%" /></State>
            <State label="No art"><MenuBanner title="Graduation" /></State>
            <State label="Loading"><MenuBanner title="Wedding" loading /></State>
          </div>
        </Preview>
        <Acc
          multiple
          items={[{
            title: "Props",
            content: (
              <PropsTable props={[
                { name: "title", type: "ReactNode", desc: "The occasion's name, set over the art." },
                { name: "subtitle", type: "ReactNode", desc: "An optional second line, such as \"1,914 designs\"." },
                { name: "image", type: "string", desc: "The banner art. Without it the banner uses the muted surface and dark text." },
                { name: "imagePosition", type: "string", def: "\"50% 50%\"", desc: "CSS object-position for the art, to keep the subject in frame." },
                { name: "href", type: "string", desc: "Makes the banner a link to the occasion's page." },
                { name: "onClick", type: "(e) => void", desc: "Makes the banner a button." },
                { name: "loading", type: "boolean", desc: "A skeleton of the same size while the art loads." },
                { name: "height", type: "number", def: "112", desc: "Height in px." },
              ]} />
            ),
          }]}
        />
      </DocSection>

      <DocSection
        title="Occasion Thumb"
        desc="A round occasion picture with its name under it, for the Shop by occasion row. A row of them scrolls sideways. Selected rings the circle in the ink colour, for a row that filters or marks the page you are on."
      >
        <Preview title="OccasionThumb" height={260} canvasBg="var(--color-bg-editor)" code={`import { OccasionThumb } from "@heartstampxo/design-system";

<OccasionThumb label="Birthday" image={thumb} href="/birthday-cards" />
<OccasionThumb label="Wedding" image={thumb} selected onClick={toggle} />`}>
          <div style={{ display: "flex", gap: "var(--space-6)", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start" }}>
            <State label="Default"><OccasionThumb label="Holiday" image={c125} onClick={() => {}} /></State>
            <State label="Selected"><OccasionThumb label="Birthday" image={c126} selected onClick={() => {}} /></State>
            <State label="No art"><OccasionThumb label="Baby" onClick={() => {}} /></State>
            <State label="Long name"><OccasionThumb label="Graduation" image={c129} onClick={() => {}} /></State>
            <State label="size={48}"><OccasionThumb label="Wedding" image={c127} size={48} onClick={() => {}} /></State>
          </div>
        </Preview>
        <Acc
          multiple
          items={[{
            title: "Props",
            content: (
              <PropsTable props={[
                { name: "label", type: "string", desc: "The occasion's name, under the circle." },
                { name: "image", type: "string", desc: "Card art for the circle." },
                { name: "href", type: "string", desc: "Makes it a link. Without it, it is a button." },
                { name: "onClick", type: "(e) => void", desc: "Click handler." },
                { name: "selected", type: "boolean", desc: "Rings the circle. On a link it marks the current page; on a button it is a toggle." },
                { name: "size", type: "number", def: "64", desc: "Circle diameter in px." },
              ]} />
            ),
          }]}
        />
      </DocSection>

      <DocSection
        title="Filter Chip"
        desc="The pills across the top of a mobile listing. Outlined when off, filled in the ink colour when selected. A chip can lead with an icon and carry a count of the filters behind it. Leave selected unset for a chip that opens a sheet rather than toggling."
      >
        <Preview title="FilterChip" height={220} canvasBg="var(--color-bg-editor)" code={`import { FilterChip } from "@heartstampxo/design-system";
import { SlidersHorizontal } from "lucide-react";

<FilterChip label="All" selected={filter === "all"} onClick={() => setFilter("all")} />
<FilterChip label="For her" selected={filter === "her"} onClick={() => setFilter("her")} />
<FilterChip label="Filters" icon={<SlidersHorizontal />} count={2} onClick={openFilters} />`}>
          <div style={{ display: "flex", gap: "var(--space-5)", flexWrap: "wrap", justifyContent: "center" }}>
            <State label="Default"><FilterChip label="For her" selected={false} /></State>
            <State label="Selected"><FilterChip label="All" selected /></State>
            <State label="With icon"><FilterChip label="Filters" icon={<SlidersHorizontal />} /></State>
            <State label="With count"><FilterChip label="Filters" icon={<SlidersHorizontal />} count={2} /></State>
            <State label="Disabled"><FilterChip label="Photo" disabled /></State>
          </div>
        </Preview>
        <Acc
          multiple
          items={[{
            title: "Props",
            content: (
              <PropsTable props={[
                { name: "label", type: "ReactNode", desc: "The chip's text." },
                { name: "selected", type: "boolean", desc: "Fills the chip and sets aria-pressed. Unset for a chip that opens something." },
                { name: "icon", type: "ReactNode", desc: "An icon before the label, drawn at 16px." },
                { name: "count", type: "number", desc: "A badge after the label: how many filters are applied. Hidden at 0." },
                { name: "...button props", type: "ButtonHTMLAttributes", desc: "Everything a button takes: onClick, disabled, aria-*." },
              ]} />
            ),
          }]}
        />
      </DocSection>

      <DocSection
        title="Listing Cross Link"
        desc="Cards and invitations have separate listing pages, so the end of one offers the other. The whole block is the link."
      >
        <Preview title="ListingCrossLink" height={220} canvasBg="var(--color-bg-editor)" code={`import { ListingCrossLink } from "@heartstampxo/design-system";

<ListingCrossLink
  question="Looking for birthday invitations?"
  action="See 80 birthday invitations"
  href="/birthday-invitations"
/>`}>
          <div style={{ width: 360, maxWidth: "100%", background: "var(--color-bg-main)", borderRadius: "var(--radius-2xl)", overflow: "hidden" }}>
            <ListingCrossLink question="Looking for birthday invitations?" action="See 80 birthday invitations" href="#" onClick={e => e.preventDefault()} />
          </div>
        </Preview>
        <Acc
          multiple
          items={[{
            title: "Props",
            content: (
              <PropsTable props={[
                { name: "question", type: "ReactNode", desc: "The question, such as \"Looking for birthday invitations?\"." },
                { name: "action", type: "ReactNode", desc: "The link text, in the brand colour with an arrow." },
                { name: "href", type: "string", desc: "Where the other listing is." },
                { name: "onClick", type: "(e) => void", desc: "Click handler, for client-side routing." },
              ]} />
            ),
          }]}
        />
      </DocSection>

      <DocSection
        title="Floating Tab Bar"
        desc="The mobile bottom navigation from the iOS handoff: a frosted pill as wide as its tabs, floating 12px above the bottom of the screen. Each tab is a 48px disc with a 20px glyph over an 8px label. The current tab is a filled ink disc with a larger glyph and no label. Render it once, near the root."
        action={
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--muted-fg)" }}>
            <input type="checkbox" checked={tabsHidden} onChange={e => setTabsHidden(e.target.checked)} /> hidden
          </label>
        }
      >
        <Preview title="FloatingTabBar" height={300} canvasBg="var(--color-bg-editor)" code={`import { FloatingTabBar, FloatingTab, FloatingTabIcon } from "@heartstampxo/design-system";

<FloatingTabBar hidden={atFooter}>
  <FloatingTab label="For You" icon={<FloatingTabIcon name="forYou" />} href="/" current={isHome} />
  <FloatingTab label="Discover" icon={<FloatingTabIcon name="discover" />} onClick={openMenu} />
  <FloatingTab label="Creation" icon={<FloatingTabIcon name="creation" />} href="/drafts" />
  <FloatingTab label="Profile" icon={<FloatingTabIcon name="profile" />} onClick={openAccount} />
</FloatingTabBar>`}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)", alignItems: "center" }}>
            {(["forYou", "discover"] as const).map(cur => (
              <State key={cur} label={`Current: ${cur === "forYou" ? "For You" : "Discover"}`}>
                <FloatingTabBar floating={false} hidden={tabsHidden}>
                  <FloatingTab label="For You" icon={<FloatingTabIcon name="forYou" />} current={cur === "forYou"} />
                  <FloatingTab label="Discover" icon={<FloatingTabIcon name="discover" />} current={cur === "discover"} />
                  <FloatingTab label="Creation" icon={<FloatingTabIcon name="creation" />} />
                  <FloatingTab label="Profile" icon={<FloatingTabIcon name="profile" />} />
                </FloatingTabBar>
              </State>
            ))}
          </div>
        </Preview>
        <Acc
          multiple
          items={[
            {
              title: "FloatingTabBar props",
              content: (
                <PropsTable props={[
                  { name: "children", type: "ReactNode", desc: "FloatingTab elements, or anything that renders one, such as a menu trigger." },
                  { name: "label", type: "string", def: "\"Main\"", desc: "Accessible name of the navigation." },
                  { name: "floating", type: "boolean", def: "true", desc: "Fixed to the foot of the screen, above the safe area. Turn it off to place the bar yourself." },
                  { name: "hidden", type: "boolean", desc: "Slides the bar away, for the foot of a page where it would cover the footer." },
                  { name: "zIndex", type: "number", def: "40", desc: "Stacking order when floating. Keep it under the drawer and dialogs." },
                ]} />
              ),
            },
            {
              title: "FloatingTab and FloatingTabIcon props",
              content: (
                <PropsTable props={[
                  { name: "label", type: "string", desc: "The tab's name. Hidden on the current tab but still read out." },
                  { name: "icon", type: "ReactNode", desc: "A FloatingTabIcon, or any SVG in currentColor." },
                  { name: "current", type: "boolean", desc: "The current page: filled disc, larger glyph, no label." },
                  { name: "href", type: "string", desc: "Makes the tab a link. Without it, it is a button. The ref is forwarded, so it can be a menu trigger." },
                  { name: "FloatingTabIcon name", type: "\"forYou\" | \"discover\" | \"creation\" | \"profile\"", desc: "The four glyphs from the iOS handoff." },
                ]} />
              ),
            },
          ]}
        />
      </DocSection>
    </DocPage>
  );
}
