import React from "react";
import { DocPage, DocSection } from "../components/docs/doc-page";

/* ═══════════════════════════════════════════════════════════
   CHANGELOG DATA
   ─────────────────────────────────────────────────────────
   Newest first. Patch versions publish automatically on every
   push to main, so consecutive housekeeping releases are rolled
   up into ranges. Add a new entry (or extend the top one) in the
   same push as the change it describes.
═══════════════════════════════════════════════════════════ */

type Release = {
  version: string;   // "2.1.41" or a rollup like "2.1.28 to 2.1.33"
  date: string;      // "1 Sep 2026"
  title: string;
  tags: string[];    // keys of TAG_STYLES
  items: string[];
};

const TAG_STYLES: Record<string, { bg: string; color: string }> = {
  feature: { bg: "rgba(16,185,129,.13)",  color: "#10b981" },
  fix:     { bg: "rgba(245,158,11,.13)",  color: "#f59e0b" },
  tokens:  { bg: "rgba(190,29,44,.10)",   color: "var(--accent)" },
  design:  { bg: "rgba(139,92,246,.13)",  color: "#8b5cf6" },
  docs:    { bg: "rgba(59,130,246,.13)",  color: "#3b82f6" },
  perf:    { bg: "rgba(20,184,166,.13)",  color: "#14b8a6" },
  major:   { bg: "rgba(239,68,68,.13)",   color: "#ef4444" },
};

const RELEASES: Release[] = [
  {
    version: "2.1.78", date: "8 Dec 2026",
    title: "Mobile mega menu components",
    tags: ["feature", "design"],
    items: [
      "New Mobile Menu page under Navigation. It has every piece of the new mobile mega menu, with its states, and a phone that rebuilds the mobile boards from these components alone.",
      "MenuDrawer slides in from the left over a dimmed page. It is 360px wide, rounded on its right side, with a back button, a title and a close button. Change contentKey and the next level slides in. Escape and the dimmed page close it.",
      "MenuRow has four styles. variant=\"section\" is an uppercase header with an optional count. \"main\" opens the next level and has a chevron. \"sub\" is a lighter leaf link with no chevron. \"all\" is the All X row in the brand colour.",
      "MenuBanner is the mobile category banner, for the top of an occasion's second level. It has art, no art and loading states.",
      "OccasionThumb is a round occasion picture with its label, with a selected state.",
      "FilterChip is the listing pill. It is outlined, or filled when selected, and can have an icon and a count.",
      "ListingCrossLink is the link to the other product at the end of a listing, for example \"Looking for birthday invitations?\".",
      "FloatingTabBar, FloatingTab and FloatingTabIcon are the floating bottom navigation from the iOS handoff, with its four glyphs. The current tab is a filled disc. hidden slides the bar away.",
      "All of them use the existing tokens. No token was added or changed.",
    ],
  },
  {
    version: "2.1.77", date: "3 Dec 2026",
    title: "Usage beacon, and page views and copies on the docs",
    tags: ["feature"],
    items: [
      "The design system now tells the analytics dashboard which components show up in your app, and which design system version it runs. You do not need to change any code. It starts when you install this version.",
      "An open page sends one small report at most once a minute, and when the tab is hidden. A report has the app name, the design system version and the names of the components on the page. Nothing about the user is sent.",
      "Your app is named by its web address, for example app.heartstamp.com. Pages on localhost never report, so local development stays quiet. Browsers with Do Not Track turned on never report.",
      "New configureUsage() function, all options optional. Use app to set your own name, sampleRate to report from only some visits (0.1 is one visit in ten), or enabled: false to switch it off.",
      "Every component now calls markUsed(\"Name\") while it renders. It only adds the name to a list, so it is safe in server components and does nothing on the server.",
      "A new test fails if an exported component does not call markUsed. When you add a component, add markUsed with its exported name as the first line.",
      "This docs site switches the beacon off, because it shows every component.",
      "This docs site now counts page views and copies, so the dashboard can show which components people and AI tools take code from. A copy counts whether it comes from a copy button or by hand, and notes if it was code, an install command or other text.",
      "Nothing about the visitor is sent, only the page and the kind of copy. The docs site does not count on localhost or with Do Not Track.",    ],
  },
  {
    version: "2.1.76", date: "28 Nov 2026",
    title: "Btn passes its ref on, so menus with a Btn trigger open again",
    tags: ["fix"],
    items: [
      "Btn now fills the ref it is given. Since 2.1.74 it kept the ref for itself, to measure the button for the loading state.",
      "This fixes DropdownMenuTrigger, PopoverTrigger and TooltipTrigger with asChild and a Btn inside. The menu opened but had no anchor, so it stayed off screen and looked like nothing happened.",
      "Btn takes a ref, on React 18 and React 19. Object refs and callback refs both work.",
      "The loading state is unchanged. The button still keeps its size while loading.",
    ],
  },
  {
    version: "2.1.75", date: "25 Nov 2026",
    title: "Marketing highlight color, Analytics in the sidebar",
    tags: ["tokens", "feature", "docs"],
    items: [
      "New color token --color-marketing-highlight (#ffe58a), for marketing only. It is a highlighter fill behind text, for example a struck through old price next to a sale price.",
      "Text on the highlight uses --color-text-primary. The highlight keeps the same value in dark mode.",
      "Color Tokens has a new Marketing group with the token and a sale price example.",
      "Getting Started has a new Analytics item, right below Changelog. It opens the design system analytics dashboard in a new tab.",
      "The dashboard shows which apps use the design system and on which version, which components they use and how often, pull requests, how much work is done with AI agents, and a health score.",
      "The dashboard is a separate app with a team password, because it shows data from private repos and this docs site is public. Ask the design system team for the password.",
      "Sidebar items can now link outside the docs. An item with an href opens it in a new tab and shows a small external link icon, in the sidebar and in search results.",
    ],
  },
  {
    version: "2.1.74", date: "20 Nov 2026",
    title: "Every change now needs a changelog entry",
    tags: ["docs"],
    items: [
      "Every push and pull request must now add an entry to this changelog page. This applies to everyone, whether they push by hand or through a code agent.",
      "A new Changelog updated check runs in CI on every push and pull request. It fails if the changelog page was not changed, or if the newest entry is not the version CI will release, which is the package.json version plus one patch.",
      "The publish and website deploy workflows run the same check first. A push without an entry is not published to npm and not deployed to the website.",
      "Renumbering the old top entry does not count. The check makes sure the previous entry is still there, below the new one. A second push to a branch before release can add items to its unreleased entry.",
      "npm install now adds a pre-push hook that runs the check before a push leaves your machine. Run it any time with npm run check:changelog.",
      "AGENTS.md explains the rule and the entry format for developers and code agents. CLAUDE.md points to it, and the README has a short section on it.",
    ],
  },
  {
    version: "2.1.73", date: "20 Nov 2026",
    title: "A new xxl button size, and loading buttons keep their size and colour",
    tags: ["feature", "fix", "docs"],
    items: [
      "Btn has a new size=\"xxl\". It is 56px tall, with 28px of padding on each side and the same 15px text as lg and xl.",
      "xxl is fully rounded. The usual 25px button radius is less than half of 56px and would leave flat ends, so xxl uses the full radius token and stays a pill. icon-xxl is a full circle.",
      "There is also size=\"icon-xxl\", a 56px square for icon only buttons, so the Button Builder can make an xxl icon button.",
      "xl is not changed. It stays at 48px, and every button that already uses it looks the same.",
      "Loading fix: a loading button no longer shrinks or fades. It keeps the width it had before loading, even when its label changes, and keeps its full colour with only the spinning icon added. Before, it took the 20% opacity of a disabled button. It still ignores clicks while loading.",
      "Docs: the Sizes section on the Button page now shows every text size, xxl, xl, lg, default and sm. Before, it showed only lg, default and sm. The props table lists each height, and the Button Builder has an xxl option.",
      "Docs: All variants now shows every size on every variant. The Icon only row shows all five icon sizes.",
      "Docs: the With Icons and Loading State sections now have a tab for every size, sm, default, lg, xl and xxl. Before, they had only sm, default and lg. In With Icons the icon grows a little on xl and xxl, and its code sample no longer writes size twice on icon only buttons.",
    ],
  },
  {
    version: "2.1.72", date: "19 Nov 2026",
    title: "The desktop grid is now 1460px, and 1600px on very wide screens",
    tags: ["tokens", "docs"],
    items: [
      "The default page track is now 1460px. It was 1200px. Columns are about 97px wide.",
      "On screens 2400px and wider (2.5K, 3K and up) the track grows to 1600px. Columns are about 108px wide. The old wide step was 1460px at 2000px.",
      "Columns stay at 12 and the gutter stays at 24px, so every span helper simply gets wider.",
      "The step is still based on the window width, not the screen resolution. A 4K laptop at 200% scaling reports 1920px, so it gets the 1460px track.",
      "The change is in tokens.css, plus the copy in styles/theme.css for the docs app. The var() fallbacks in grid.css, the nav and every block now say 1460px, so a page that only imports grid.css gets the new default too.",
      "Website footer: the link lists now use seven of the twelve columns from a 1460px window up, and eight below that. Before, the switch was at 2000px.",
      "The grid overlay, the Grid docs page, the block docs notes and the tests all use the new numbers.",
      "Mobile and tablet keep their own grids: 4 columns on mobile and 12 on tablet, both with a 16px gutter. Their track is fluid, so it fills the screen and never reaches 1460px. The Grid docs page now says Fluid for them, and the grid overlay shows the width actually on screen instead of the cap.",
    ],
  },
  {
    version: "2.1.71", date: "31 Oct 2026",
    title: "Stampy menu options show their full text",
    tags: ["fix"],
    items: [
      "Options in OverflowMenu, ChecklistOverflowMenu, ActionOverflowMenuList and ActionChecklistOverflowMenu were cut to one line with an ellipsis. When Stampy offered rewritten messages, every option read the same up to the cut and there was no way to see the rest before picking one.",
      "Long options now wrap onto as many lines as they need. One-line options keep the 36px row, and the list keeps its 216px height, so short lists look exactly as before and long ones scroll.",
      "The number badge and the checkbox sit on the first line of a wrapped option rather than its middle.",
      "Show more still scrolls the first new option to the top of the list. It now measures where that option is, instead of assuming every row is 36px.",
    ],
  },
  {
    version: "2.1.70", date: "2 Oct 2026",
    title: "Image uploads in chat, a logged out nav, and a draggable chat panel",
    tags: ["feature", "docs", "tokens"],
    items: [
      "The Stampy chat input now has real image upload. Tap Add reference images, pick a photo from your device, and it appears as a chip above the text input. Hit send and the message posts as a UserImageBubble with the photo on top and whatever caption you typed below. Send with no caption and the bubble is just the photo.",
      "The hidden file input is scoped to common image formats (jpeg, png, webp, gif), caps at 10 MB, and reads through FileReader into a data URL so nothing leaves the browser. SVG is left out on purpose: it renders fine in an img tag but can still reach for remote resources.",
      "ChecklistOverflowMenu now has a primary Send button that takes over from Skip the moment anything is ticked. The pill slides in from the right as Skip slides out, so the swap reads as one motion. Pass onSend to opt in; omit it and the Skip-only behaviour is unchanged.",
      "TemplateOverflowMenu card body text now reads at 15px like the menu header, not 13px. The card height is unchanged, so longer Front and Inside blocks clip to fit as before.",
      "WebsiteNavV2 now has a logged out state. Pass isAuthenticated={false} and the avatar swaps for a primary Sign In pill. The cart stays so a visitor can collect items before signing in, and the bell drops because notifications only make sense for a signed in user. A separate showNotifications prop also hides the bell when you want to turn it off independently of auth.",
      "The Sign In pill is 40px tall and uses the same font tokens as Get the App and Reminders, so the whole action row keeps its baseline whether the user is signed in or not. Mobile mirrors the same swap in the compact bar.",
      "WebsiteNavV2 search chip label changed from Ask Stampy AI to Try Easy Wizard Now. The onAskStampy prop name stays, only the copy moved.",
      "The Stampy chatbot panel can now be resized by dragging its left edge. A thin gray handle appears on hover, drag through 450 to 600 px, double click to reset. Works in both the normal and expanded chat modes on desktop; skipped on mobile and in embedded sheets.",
      "The Stampy chatbot docs preview now fills the viewport when Preview goes fullscreen (no white bands above and below), and the in-chat expand button grows to the real container height via a ResizeObserver on the demo wrapper.",
      "Docs body copy (section descriptions, callouts, placeholder text) now uses the 15px regular token, matching the page subtitle scale across every page. Code blocks and small UI chrome stay at 13px.",
    ],
  },
  {
    version: "2.1.69", date: "1 Oct 2026",
    title: "A user bubble for when the user shares a photo",
    tags: ["feature"],
    items: [
      "UserBubble only ever carried text. Chats were losing a case the design has had for a while: the user shares a photo alongside their message, and both belong in one bubble.",
      "There is now a UserImageBubble. It is right aligned like UserBubble, uses the same bubble background and radius, and takes a src for the photo plus an optional text for a caption below.",
      "The image is a fixed 64x64 thumbnail at the top left of the bubble. The caption sits below the image, aligned to the same left edge. With no text the bubble is just the thumbnail. The 64x64 is a hard cap so a tall or wide photo does not stretch the row.",
      "Exported through hs-stampy-chat alongside UserBubble, so one import line gets you both: import { UserBubble, UserImageBubble } from '@heartstampxo/design-system'.",
      "Docs: a new User Image Bubble section on the Chat Bubbles page, between User Bubble and Style Carousel. It shows the photo-with-caption and photo-only shapes side by side, with a props table.",
      "The demo image reuses the first entry from STYLE_OPTIONS (the Cartoon style), so the same asset appears in the Style Carousel preview below and no new asset ships for the docs.",
    ],
  },
  {
    version: "2.1.68", date: "29 Sep 2026",
    title: "The wide grid track is now 1460px instead of 1400px",
    tags: ["tokens", "docs"],
    items: [
      "On viewports 2000px and wider the page track was 1400px. It is now 1460px. Columns and gutter stay at 12 and 24px, so the extra 60px goes into column width, from 92px to 97px, and every span helper widens with it.",
      "The change is one line: --grid-max-width in the 2000px media query in tokens.css. Anything reading the token, .hs-page-grid, the grid overlay, the marketing nav and every block that rides --grid-max-width, picks the new width up on its own with no code change on the consumer.",
      "The docs mirror in styles/theme.css was moved in step, so the docs app widens with the design system rather than lagging a version behind it.",
      "The Grid docs page, the WebsiteNavV2 note, and the block callouts on FAQ, USP grid, testimonial, SEO columns, app showcase, promo band, deals, CTA band and format band now all quote 1460px.",
      "The GridInspector overlay reads the new width from the same helper the tests use, so its readout stays honest.",
      "Two tests pin the value: the components test asserts --grid-max-width lands at 1460px at 2000px and up in tokens.css and that gridBreakpointFor returns 1460 on Wide. Keeping them in one place is how the CSS and the JS helper stay in step.",
    ],
  },
  {
    version: "2.1.65", date: "8 Sep 2026",
    title: "The offer bar scrolls a long line instead of wrapping it",
    tags: ["feature", "fix"],
    items: [
      "The offer bar under each promo band kept its line on one row until the bar got narrow, then let it wrap. On a phone the Get 30% off line ran to three rows and pushed the bar from 52px to about 120px.",
      "It now stays one line and scrolls leftward on a continuous loop. The line is duplicated and the pair moved by exactly one copy plus the gap, so the loop closes on itself and you never see it jump back.",
      "Whether it scrolls is measured, not tied to a screen width. A short offer still fits on a phone and stays centred. A long one can overflow a desktop bar and will scroll there too.",
      "Speed is fixed at 60px a second, and the duration comes from how far the line has to travel. A longer offer takes longer rather than scrolling faster, so every offer reads at the same pace.",
      "Hovering the bar, or focusing it with a keyboard, holds it still so the line can be read.",
      "Under prefers-reduced-motion nothing scrolls and the line wraps instead. A clipped offer is worse than a taller bar.",
      "The repeated copy is hidden from screen readers, so the offer is announced once, and the chevron sits outside the scrolling window so it stays put while the line moves.",
      "Pass marquee false on the banner to switch it off and let a long line wrap.",
    ],
  },
  {
    version: "2.1.64", date: "8 Sep 2026",
    title: "The smaller headings now actually apply in the blocks",
    tags: ["fix", "tokens"],
    items: [
      "2.1.63 added the smaller headline scale but put it behind a viewport media query only. A media query reports the browser window, not the box a block is drawn in, so a block rendered at phone width inside a desktop page kept the desktop sizes. That is exactly what the docs preview does: it sets a width on a plain wrapper rather than an iframe, so the preview never triggered the query and the headings stayed at 40px.",
      "The blocks already knew about this. They size themselves with container queries for the same reason, and the note explaining why has been in the code the whole time. The type scale should have followed the same rule and did not.",
      "Every block now applies the smaller scale from its own container as well, at the same 768px, so the type matches the layout being drawn. In a preview, in a narrow page column, or on a phone, the headings are now the size the layout is.",
      "The sizes are named once in tokens.css as h1-sm through subheadline-sm. Both the viewport query and the blocks point at those, so changing a size changes it in one place. On a real phone both fire and agree.",
      "The tokens are set on the children of each block rather than on the block itself, because an element cannot be matched by the container it establishes. Setting them on the root would have done nothing.",
      "38 tests cover this: that the sizes are named once, that they carry the hs-website numbers, that every block with a container applies them, that they land below the container root rather than on it, and that the rule survives the stylesheet minifier, which strips whitespace around the child combinator these rules depend on.",
    ],
  },
  {
    version: "2.1.63", date: "8 Sep 2026",
    title: "Headings now shrink on mobile, and Thanksgiving's headline fits",
    tags: ["fix", "tokens", "design"],
    items: [
      "Headings were the desktop size on every screen. On a phone that meant 56px of h1 and 40px of h2, which is about seven characters to a line on a 390px screen.",
      "The smaller scale existed, but only on hs-website. It sat in that site's own stylesheet as a set of overrides on top of the design system's tokens, so the site looked right and everything else built on the design system kept the desktop sizes all the way down to a phone. That includes every block in this package.",
      "Those numbers now live in tokens.css, so the scale belongs to the design system rather than to one page. Below 768px: h1 is 34px, h2 is 28px, h3 is 24px, h4 is 18px, h5 is 16px, and both subheadline sizes are 20px. Above 768px nothing changes.",
      "The leading for h1, h2 and h3 changes with them, to the ratios hs-website uses: 1.15, 1.2 and 1.25. Without this the tokens keep their fixed pixel leading, and 64px of leading under 34px text reads as a gap rather than a line. h4, h5 and the subheadlines drop by 2px to 4px and keep the leading they had, which still sits in range.",
      "20 heading declarations across the blocks pick this up, because they already used the tokens. Body copy stays at 16px, which is what hs-website does too.",
      "This reaches every component that uses these tokens, not only the blocks. That is the point: the design system was the thing that was wrong, and hs-website was working around it.",
      "Thanksgiving promo: the headline fits on two lines again. Start your holiday preparations early. was wrapping onto a third, because the block was using the 611px measure meant for shorter headlines. It now uses 738px, the width the handoff specifies. Independence Day and Valentine's Day already set their own.",
    ],
  },
  {
    version: "2.1.61 to 2.1.62", date: "7 Sep 2026",
    title: "Promo Blocks: six seasonal bands on one engine, plus the marketing blocks",
    tags: ["feature", "design", "fix", "docs"],
    items: [
      "Six seasonal promo bands ship under one Promo Blocks page: Christmas, Thanksgiving, Independence Day, Halloween, Valentine's Day and New Year. They are one component, not six. PromoBand holds the structure and the stylesheet, and each season is a small preset that supplies only its own ground, art and copy.",
      "Decoration comes in three shapes and a season picks what it needs. pixelBand is a strip along the top, used by Christmas, Thanksgiving, Halloween, Valentine's Day and New Year. cornerArt is a single drawing pinned to a corner, used by the Independence Day flag. decorations is loose art scattered behind the content, used by Halloween for its two bats and three spider webs. A band can carry any of them, all of them, or none.",
      "New Year's fireworks are 351px deep, so the header sits inside the art rather than below it. That needed no new code, because the strip already draws behind the content. Independence Day is the opposite case: its flag is opaque all the way across, so the band's top padding clears the full height of it at any screen width. Deep art you can sit on is the easy one. Opaque art is the one that needs room.",
      "The six product callouts, from Printing through to Custom Envelope, are shared from a single place. Every season reads the same list, so they cannot drift apart as seasons are edited.",
      "Every season exports its defaults. Take the approved cards, features, banner, ground or headline and change one field without restating the rest, or pass false to any section to drop it.",
      "Also new: FAQ, app showcase, testimonial, SEO columns, USP grid, announcement bar, closing section, deals, format band and website footer blocks, plus the privacy banner and bottom glass components.",
      "Grid fix: the closing section and the announcement bar now ride the design system track. Both used spacing tokens that were close to the grid margin rather than the margin itself, so neither could be lined up with --hs-track-max the way every other block could. The closing section's side padding is now the grid margin, and the announcement bar's line is held to the track while its pink ground stays full width. Nothing moves at default settings.",
      "Fix with wider reach: band padding travels as a custom property instead of an inline style. An inline style beats every stylesheet rule, so a promo band was keeping its desktop padding all the way down to a phone and the small-screen rules never applied. All six seasons get their mobile spacing back.",
      "The app showcase's digital panel now uses a clip with a real alpha channel. The old one had a flat grey ground that was invisible on the light panel it was drawn for and a visible grey plate on a dark one. The block's own notes had logged this as a defect and named the fix; nothing in the code had to change to take it.",
      "Security pass over the blocks: no innerHTML, no eval, and no unguarded links. Every anchor goes through safeHref, and every CSS url() is a bundled asset rather than a value from a caller.",
      "30 tests cover the promo family: the exported defaults, that all six render the same structure, that each section can be dropped, that the decoration slots behave, and that a javascript: link on a card or an offer bar is neutralised.",
    ],
  },
  {
    version: "2.1.60", date: "5 Sep 2026",
    title: "Mega menu links now follow the theme",
    tags: ["fix", "tokens"],
    items: [
      "The link columns in the WebsiteNavV2 mega menu, the ones under By Recipient, By Reason and the rest, were set to the hex #4a4a48 by hand. It is a light mode grey, and it never changed with the theme.",
      "In dark mode this left the links washed out against the panel. The contrast was 2.07 to 1, well under the 4.5 to 1 that body text needs. The column headings next to them looked right the whole time, because they inherit --color-text-primary and flip on their own, which made the links look like the odd one out.",
      "The links now use the --color-text-secondary token. Contrast is 10.46 to 1 in dark mode and 5.17 to 1 in light. Light mode looks a little softer than before, which is the intended step down from the headings.",
    ],
  },
  {
    version: "2.1.59", date: "4 Sep 2026",
    title: "Get the App button now follows the theme",
    tags: ["fix"],
    items: [
      "The Get the App button in WebsiteNavV2 was set to pure black by hand, so it never changed with the theme. In dark mode the background stayed black while the label colour turned near black, and the text almost disappeared. The contrast was 1.14 to 1.",
      "The button now uses the --color-brand-secondary token, the same one its hover and pressed states already used. In dark mode it turns light with dark text. Contrast is now 16.89 to 1.",
      "This also fixes a smaller problem in light mode. Pressing the button used to make it lighter than its resting state. Now it gets darker, which is what you expect. The resting colour is #242423 instead of pure black.",
    ],
  },
  {
    version: "2.1.58", date: "4 Sep 2026",
    title: "Changelog: bullets and plainer wording",
    tags: ["fix", "docs"],
    items: [
      "The changelog list shows bullet points again. Tailwind clears the markers on every list, so they had never drawn.",
      "Entries now use simple English and short sentences.",
      "Version and date ranges use the word to instead of a dash. For example, 2.1.28 to 2.1.33.",
    ],
  },
  {
    version: "2.1.57", date: "4 Sep 2026",
    title: "WebsiteNavV2: grid alignment and button fixes",
    tags: ["fix", "docs"],
    items: [
      "You can now line the nav bar up with a page grid that is measured a different way. Set --nav-track-margin on the nav or on any parent element, and --nav-track-max too if you need it. Leave them alone and nothing changes.",
      "The nav bar still grows with the page. On screens 2000px and wider it goes from 1200px to 1400px on its own. This only works if you leave --grid-max-width alone. Giving it a fixed value is what used to hold the bar at 1200px while the rest of the page grew.",
      "Why the bar looked wrong before: the grid treats --grid-max-width as the outer width of the track, then takes --grid-margin off the inside. So the content is 1168px, not 1200px. If your page treats 1200px as the content width, the bar came out 32px narrower. That pulled it in by 16px on each side and pushed the last category out of view.",
      "Mega menu buttons no longer show a grey box. The filters and the items are plain buttons, and browsers give plain buttons a grey background and a small padding. The nav now clears both. Labels sit flat again and line up under their column headings. The language dropdown rows and the promo tile had the same problem. The docs site never showed it, because Tailwind clears these for us.",
      "Red text now uses the Link colour instead of the brand red. This covers the mega menu filters and items, the category links when you hover or select them, and Mark all as read in Notification. Light mode looks the same. Dark mode now uses a lighter red that is easier to read on a dark background.",
      "Docs fix: the token table said --grid-max-width was the maximum content width. It is the outer width of the track. The table now says so and shows how to work out the content width. The Website Navigation page shows how to line the nav up with your own grid.",
    ],
  },
  {
    version: "2.1.56", date: "2 Sep 2026",
    title: "WebsiteNavV2: mega menu, language, reminders, mobile",
    tags: ["feature", "design", "fix"],
    items: [
      "Mega menu, from the mega-menu handoff: the panel drops out of the category row on hover with a filter rail, four link columns and a promo tile. Switching categories swaps the dataset without closing, leaving the row closes after a 140ms grace period so the pointer can cross the gap, focus opens it exactly as hover does, and Escape closes at once. Eleven datasets ship as the default and are overridable via megaMenus; onMegaSelect reports the category alongside the filter, item or promo clicked. Production has no mobile mega menu, so the compact bar drops the row and the panel with it.",
      "Language dropdown on the globe: 167px card with an inset hairline ring under the shadow, staggered pop-in, radio semantics and a check on the active row. Wired through languages / language / onLanguageChange.",
      "Reminders sidebar on the Reminders action, built on the design system's own Sheet (direction=right) so the overlay, slide, focus handling and close button come from one place. The nav supplies the contents plus the spec's 456px width and off-white ground.",
      "The notification tray now opens from the nav's bell. Notification ships its own trigger, so the nav's duplicate bell was removed rather than a second one added; the two were already pixel-identical. Notification gained an additive onOpenChange so the nav can react to the panel opening.",
      "One component covers both layouts. WebsiteNavV2 measures its own box and swaps to a compact 56px bar below 768px, so a caller mounts it once and needs no second import. It measures itself rather than the viewport, so it also collapses inside a narrow frame on a wide screen; mobile forces the phone layout for design review.",
      "Scroll auto-hide on the compact bar, phone only, skipped under reduced motion and paused while any surface is open, since transforming the nav would drag the fixed tray and sheet along with it.",
      "Accessibility fix with wider reach than the nav: cssMin stripped whitespace on both sides of a colon, which collapsed \".root :focus-visible\" to \".root:focus-visible\" and silently moved the focus ring off every child and onto the root. Keyboard focus outlines were missing throughout WebsiteNavV2 and the notification tray. Colons are now stripped on the trailing side only.",
      "The closed mega panel no longer holds ~40 buttons in the tab order: pointer-events does not remove focusability, so the closed state now carries visibility:hidden and aria-hidden, with a delayed transition so the collapse still animates. A dataset taller than the fixed 372px drop now scrolls, which the code comment had always claimed but nothing implemented.",
      "Hardening: the category-keyed dataset maps are read with own-property lookups. megaMenus is documented as CMS-fed, and a label of \"__proto__\", \"constructor\" or \"toString\" previously resolved to an inherited member of Object, defeated the fallback and crashed the panel.",
      "The notification sheet's phone offset now reads the nav bar's own height (--notif-m-top resolves to --nav-m-h) instead of a hardcoded 46px that predated the compact bar, so the two cannot drift.",
      "Sheet gained an optional container prop, forwarded to its portal, so a sheet can be bounded inside a docs preview or device frame instead of the viewport.",
      "Docs Preview: desktop is the default viewport again, and the full-screen button is a real Fullscreen API toggle rather than a second 100% width preset that did nothing.",
    ],
  },
  {
    version: "2.1.55", date: "1 Sep 2026",
    title: "Notification component",
    tags: ["feature"],
    items: [
      "New Notification component from the approved standalone: bell trigger with unread dot, pop-in panel with staggered rows, per-row kebab menus (mark as unread, archive), Mark all as read, optional Show more link and delivery-progress strip.",
      "On touch screens or narrow viewports, rows swipe right to mark read and left to archive, revealing the action panes.",
      "Data-driven via NotificationItem[]; documented under Feedback & Status; exported from the package root and the /hs entry.",
      "NotificationRow is exported for standalone composition; the docs show read / unread states and the delivery progress at every stage.",
      "Mobile: under 768px the panel becomes a full-height sheet below the header, and the mobile prop forces the phone presentation (and mouse swipe) at any width, shown in a device frame on the docs page.",
      "QA + security pass: component stylesheets are now minified at load and injected into <head> once per component type (ref-counted, useInsertionEffect, no paint flash, animations untouched); removed the unused react-router dependency, clearing the only high-severity production vulnerability; all dangerouslySetInnerHTML sites reviewed as static bundled content.",
    ],
  },
  {
    version: "2.1.53", date: "1 Sep 2026",
    title: "WebsiteNavV2 (testing phase)",
    tags: ["feature", "design"],
    items: [
      "Next-generation website navigation, in validation on the Website Navigation page: typewriter search pill with ⌘K shortcut, Apple-mark Get the App, Reminders, language / notifications / cart buttons, category strip with mega-panel hover hooks, and the Ask Stampy AI chip with twin sheen sweeps.",
      "Dogfoods HSLogo, Kbd, and Avt; both rows ride the marketing grid track; reduced-motion disables the caret and sheens.",
      "HSLogo no longer clips its edge-to-edge artwork at small sizes (overflow: visible on all variants).",
      "Copy-paste audit across every component page: all 57 code-sample imports now use @heartstampxo/design-system (the pre-rename @heartstamp scope and internal @/ paths are gone), the copy button's import rewriter targets the right package, the Toast sample uses the real Toaster + sonner API instead of a nonexistent useToast hook, and all 48 sampled symbols are verified against the built package exports.",
    ],
  },
  {
    version: "2.1.52", date: "1 Sep 2026",
    title: "Docs site on the grid",
    tags: ["fix", "design"],
    items: [
      "On wide viewports the grid overlay stayed at 1200px while the inspector readout correctly said 1400px: the docs app never imported tokens.css, which carries the 2000px media override for --grid-max-width. The grid tokens and wide-tier media query now also live in the docs theme.css.",
      "The docs content column now rides the grid track itself: --grid-max-width wide with the grid's 16px margins (was a hardcoded 1140px), so pages widen to 1400px on the wide tier and align with the GridInspector overlay.",
    ],
  },
  {
    version: "2.1.51", date: "1 Sep 2026",
    title: "Token audit: Tailwind values and docs chrome",
    tags: ["tokens", "docs"],
    items: [
      "Stampy chat suite and shadcn primitives: arbitrary Tailwind px values (text-[15px], leading-[20px], gap-[8px], rounded-[12px], ...) now reference the existing tokens via var().",
      "Docs app: ~400 hardcoded sizes, weights, radii, and spacing values snapped to their exact token equivalents; code samples now demonstrate token usage too.",
      "Left by policy: sub-12px micro chrome and off-scale one-offs (17, 22, 26px, 20px radii) that have no token equivalent.",
    ],
  },
  {
    version: "2.1.50", date: "1 Sep 2026",
    title: "Token audit: colors, weights, shadows",
    tags: ["tokens", "fix"],
    items: [
      "All numeric font weights in published components moved to the --font-weight-* scale (52 spots); shadows matching the scale moved to --shadow-* tokens.",
      "Button Builder destructive preview matched the shipped button: it now uses the error token instead of a stray #ef4444.",
      "Docs: 44 hardcoded accent reds replaced with var(--accent) / var(--accent-subtle), fixing the wrong red in dark mode.",
      "Intentional literals (brand palettes, swatch data, the white paper zone, mascot ground, switch thumb) documented in code as deliberate exceptions.",
    ],
  },
  {
    version: "2.1.49", date: "1 Sep 2026",
    title: "Docs body text on tokens",
    tags: ["tokens", "docs"],
    items: [
      "Page subtitles were hardcoded at 14px in the shared DocPage component; they now use Body 15, and section descriptions use the Body 13 token.",
    ],
  },
  {
    version: "2.1.46 to 2.1.48", date: "1 Sep 2026",
    title: "Sidebar spacing",
    tags: ["design"],
    items: [
      "Nav rows get 2px vertical gaps between them.",
      "Sidebar width settled at 280px on all viewports.",
    ],
  },
  {
    version: "2.1.45", date: "1 Sep 2026",
    title: "Sidebar upgrade",
    tags: ["feature", "design"],
    items: [
      "Exactly one sidebar group stays open; opening another closes the current one, and the open group follows the active page. The Accordion component gains a collapsible prop (default true) to support this.",
      "Sidebar widened from 220px to 320px on desktop (280px mobile drawer).",
      "Group headers show item counts; the version footer now opens this changelog.",
      "On mobile, picking a page closes the drawer.",
    ],
  },
  {
    version: "2.1.44", date: "1 Sep 2026",
    title: "Sidebar readability",
    tags: ["design", "docs"],
    items: [
      "Sidebar nav rows bumped from Label 12 to Label 15; the search input follows the standard input size token.",
      "Group eyebrow titles and the version footer stay at Label 12 by design.",
    ],
  },
  {
    version: "2.1.43", date: "1 Sep 2026",
    title: "Hardcoded font-size sweep",
    tags: ["tokens", "fix"],
    items: [
      "Published components now use type tokens: chat bubbles and popover fields moved off 14px to Body 15 / input tokens, panel titles snapped to H5, tabs and mascot labels to the Label tokens.",
      "Docs: chatbot page descriptions and the remaining 14px labels mapped to Body 15 / Label 15.",
      "Changelog page body copy bumped to Body 15 and Label SB 15 for readability.",
      "Badge numerals (10px) remain an intentional sub-label exception, documented in code.",
    ],
  },
  {
    version: "2.1.42", date: "1 Sep 2026",
    title: "Changelog page",
    tags: ["docs"],
    items: [
      "This page: a curated release timeline under Getting Started, with category tags and housekeeping bumps rolled up into version ranges.",
      "Promo font note corrected: Oldstyle Italic HPLHS is a free HPLHS face, not a licensed one.",
    ],
  },
  {
    version: "2.1.41", date: "1 Sep 2026",
    title: "Typography token sync with Figma",
    tags: ["tokens", "docs"],
    items: [
      "Line-height tokens (--line-height-*) for every text style, sourced from the updated textStyles.json export.",
      "Reusable font-weight scale: --font-weight-light (300) through --font-weight-bold (700).",
      "New H6 heading level: 16px / 24px line height, with element defaults in theme.css.",
      "Three Promo text styles in Oldstyle Italic HPLHS (free HPLHS face, EB Garamond italic fallback until bundled).",
      "H3 and H4 negative letter-spacing removed per the updated Figma spec (was -4% / -2%, now 0).",
      "Typography Tokens docs page: line-height columns, weight variants per heading, Promo section and family card.",
    ],
  },
  {
    version: "2.1.40", date: "22 Aug 2026",
    title: "Dynamic grid: wide tier",
    tags: ["feature", "tokens"],
    items: [
      "The page grid track is no longer fixed at 1200px: viewports 2000px and up now get a 1400px track (12 columns, 24px gutters).",
      "Token-driven via --grid-max-width, so consumers importing tokens.css alongside grid.css pick up the wide tier automatically.",
    ],
  },
  {
    version: "2.1.38 to 2.1.39", date: "8 Aug 2026",
    title: "Bundle-size pass",
    tags: ["perf"],
    items: [
      "Optimised images, modularised imports, and removed unused libraries.",
      "Restored the fflate devDependency used by the demo zip export.",
    ],
  },
  {
    version: "2.1.34 to 2.1.37", date: "7 to 8 Aug 2026",
    title: "Loader fix (ENG-1457)",
    tags: ["fix"],
    items: [
      "Iterative fixes to the loader behaviour tracked under ENG-1457.",
    ],
  },
  {
    version: "2.1.28 to 2.1.33", date: "3 to 4 Aug 2026",
    title: "Grid Inspector",
    tags: ["feature", "fix", "design"],
    items: [
      "Sticky grid-inspector overlay for verifying column alignment, with a pure toggle and a documented component API.",
      "Dark mode treatment for the inspector tool region.",
      "grid.css added to the package exports; CSS setup docs corrected.",
    ],
  },
  {
    version: "2.1.26 to 2.1.27", date: "30 Jul 2026",
    title: "Formatting Toolbar and Coaching Tips",
    tags: ["feature", "fix"],
    items: [
      "New Formatting Toolbar component with its popovers, plus the Coaching Tips component.",
      "Accessibility and responsive fixes: real interaction states, mobile width cap, restored hover / toggle / alignment feedback.",
      "Five referenced-but-missing tokens defined; dropdown menus in fixed mode now size to their content.",
      "Test suite repaired: jsdom canvas stub and Testing Library cleanup.",
    ],
  },
  {
    version: "2.1.23 to 2.1.25", date: "22 to 28 Jul 2026",
    title: "StampyPromotions polish",
    tags: ["feature", "fix"],
    items: [
      "Card artwork, super-like Lottie animation, reward input, and skip-to-back auto-advance for the promotions deck.",
      "inputLeading slot added to the Stampy overflow menu input.",
    ],
  },
  {
    version: "2.1.20 to 2.1.22", date: "19 to 21 Jul 2026",
    title: "Marketing page grid system",
    tags: ["feature", "tokens", "docs"],
    items: [
      "12-column responsive grid: tokens, grid.css, and a Grid System docs page.",
      "Grid System moved into the Getting Started section of the sidebar.",
    ],
  },
  {
    version: "2.1.15 to 2.1.19", date: "10 to 15 Jul 2026",
    title: "Color token cleanup and promotions deck",
    tags: ["feature", "tokens", "fix"],
    items: [
      "StampyPromotions swipeable card deck component.",
      "--color-text-link token introduced (renamed from --color-text-brand); Color Tokens page synced to top-nav dark mode.",
      "Button primary-ghost dark mode fix; link variant now uses --color-text-link.",
    ],
  },
  {
    version: "2.1.13 to 2.1.14", date: "22 Jun 2026",
    title: "React 19",
    tags: ["major", "fix"],
    items: [
      "Libraries and code updated for React 19.",
      "ProfileNav labels updated: My drafts, My favorites, My orders.",
    ],
  },
  {
    version: "2.1.4 to 2.1.12", date: "5 to 11 Jun 2026",
    title: "Mascot page and chatbot overflow menus",
    tags: ["feature", "design"],
    items: [
      "Mascot page with anatomy slider and asset grids.",
      "Iteration series on the Stampy chatbot overflow menus (show more / hide skip behaviours).",
    ],
  },
  {
    version: "2.1.1 to 2.1.3", date: "21 May 2026",
    title: "v2.1: button builder and docs polish",
    tags: ["feature", "docs", "tokens"],
    items: [
      "Button Builder extracted to its own page; bug fixes and token cleanup.",
      "Figma component link added to every DocPage header.",
      "Installation docs updated for v2.1 accuracy.",
    ],
  },
  {
    version: "2.0.1", date: "20 May 2026",
    title: "v2: per-component CSS architecture",
    tags: ["major", "tokens"],
    items: [
      "CSS split into tokens.css plus per-component files (starting with btn.css), replacing the single bundled stylesheet as the primary consumption path.",
    ],
  },
];

/* ═══════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════ */

function TagBadge({ tag }: { tag: string }) {
  const s = TAG_STYLES[tag] ?? TAG_STYLES.feature;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", padding: "1px 8px", borderRadius: "var(--radius-full)",
      fontSize: 10, fontWeight: "var(--font-weight-semibold, 600)" as any, letterSpacing: ".03em", textTransform: "uppercase" as const,
      background: s.bg, color: s.color,
    }}>
      {tag}
    </span>
  );
}

export function PageChangelog() {
  return (
    <DocPage
      title="Changelog"
      subtitle="What changed in the design system, release by release. Every push to main publishes a patch version automatically; the notable changes are curated here, newest first. Housekeeping releases are rolled up into version ranges."
    >
      <DocSection title="Releases">
        <div style={{ position: "relative", paddingLeft: "var(--space-6)" }}>
          {/* timeline rail */}
          <div style={{ position: "absolute", left: 5, top: 6, bottom: 6, width: 2, background: "var(--border)", borderRadius: 1 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-7)" }}>
            {RELEASES.map((r, i) => (
              <div key={r.version} style={{ position: "relative" }}>
                {/* timeline dot */}
                <div style={{
                  position: "absolute", left: -24, top: 5, width: 12, height: 12, borderRadius: "var(--radius-full)",
                  background: i === 0 ? "var(--accent)" : "var(--bg)",
                  border: i === 0 ? "2px solid var(--accent)" : "2px solid var(--border)",
                  boxSizing: "border-box" as const,
                }} />
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2-5)", flexWrap: "wrap" as const, marginBottom: "var(--space-1-5)" }}>
                  <code style={{
                    fontFamily: "monospace", fontSize: "var(--font-size-label-12)", fontWeight: "var(--font-weight-bold, 700)" as any, color: "var(--accent)",
                    background: "var(--accent-subtle)", padding: "2px 9px", borderRadius: "var(--radius-full)",
                  }}>v{r.version}</code>
                  {i === 0 && (
                    <span style={{ fontSize: 10, fontWeight: "var(--font-weight-bold, 700)" as any, letterSpacing: ".04em", textTransform: "uppercase" as const, color: "var(--accent)" }}>Latest</span>
                  )}
                  <span style={{ fontSize: 11.5, color: "var(--muted-fg)" }}>{r.date}</span>
                  <span style={{ display: "flex", gap: "var(--space-1)", flexWrap: "wrap" as const }}>
                    {r.tags.map(t => <TagBadge key={t} tag={t} />)}
                  </span>
                </div>
                <div style={{ fontSize: "var(--font-size-label-sb-15)", fontWeight: "var(--font-weight-label-sb-15)" as any, color: "var(--fg)", marginBottom: "var(--space-1-5)" }}>{r.title}</div>
                {/* listStyle is set explicitly: Tailwind's preflight clears it on
                    every ul, so the markers never drew. Plain block layout rather
                    than flex, since a flex item's marker is the shakiest corner of
                    list rendering across engines, and gap is not worth that. */}
                <ul style={{ margin: 0, paddingLeft: 18, listStyle: "disc", listStylePosition: "outside" }}>
                  {r.items.map(item => (
                    <li key={item} style={{ fontSize: "var(--font-size-body-15)", fontWeight: "var(--font-weight-body-15)" as any, color: "var(--muted-fg)", lineHeight: 1.55, marginBottom: "var(--space-1)" }}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontSize: "var(--font-size-body-15)", fontWeight: "var(--font-weight-body-15)" as any, color: "var(--muted-fg)", margin: "24px 0 0", lineHeight: 1.6 }}>
          Earlier history (v1.x: the Stampy chatbot suite, pill tabs, profile nav, style sidebar, and the original component set) lives in the{" "}
          <a href="https://github.com/heartstampxo/heartstamp-design-system/commits/main" target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
            GitHub commit log
          </a>.
        </p>
      </DocSection>
    </DocPage>
  );
}
