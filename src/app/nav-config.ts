/* ═══════════════════════════════════════════════════════════
   NAV CONFIG — single source of truth for sidebar navigation
═══════════════════════════════════════════════════════════ */

/** Badge colours for nav item labels (new / beta / deprecated) */
export const LABEL_COLORS: Record<string, { bg: string; color: string }> = {
  new:        { bg: "rgba(16,185,129,.13)", color: "#10b981" },
  beta:       { bg: "rgba(245,158,11,.13)",  color: "#f59e0b" },
  deprecated: { bg: "rgba(239,68,68,.13)",   color: "#ef4444" },
};
/**
 * The design system analytics dashboard (usage, pull requests, AI agents,
 * health). A separate, password-protected app, because it shows data from
 * private repos and this docs site is public. Code: ds-analytics.
 */
export const ANALYTICS_URL = "https://ds-analytics-five.vercel.app";

/* An item with `href` opens that address in a new tab instead of a docs page */
export const NAV = [
  {
    title: "Getting Started", items: [
      { title: "Introduction",  id: "intro"   },
      { title: "Installation",  id: "install" },
      { title: "Theming",       id: "theming" },
      { title: "Grid System",   id: "tokens-grid", label: "new" },
      { title: "Changelog",     id: "changelog",   label: "new" },
      { title: "Analytics",     id: "analytics",   href: ANALYTICS_URL },
    ]
  },
  {
    title: "Assets", items: [
      { title: "Icons",         id: "icons" },
      { title: "Custom Icons",  id: "custom-icons", label: "new" },
      { title: "Branding",      id: "logos", label: "new" },
      { title: "Mascot",        id: "mascot", label: "new" },
    ]
  },
  {
    title: "Tokens", items: [
      { title: "Color",      id: "tokens-color"      },
      { title: "Typography", id: "tokens-typography" },
      { title: "Spacing",    id: "tokens-spacing"    },
      { title: "Radius",     id: "tokens-radius"     },
      { title: "Shadow",     id: "tokens-shadow"     },
    ]
  },
  {
    title: "Components", items: [
      /* ── Layout & Structure ─────────────────────────────── */
      { title: "Accordion",       id: "accordion",    group: "Layout & Structure" },
      { title: "Aspect Ratio",    id: "aspect-ratio", group: "Layout & Structure" },
      { title: "Card",            id: "card",         group: "Layout & Structure" },
      { title: "Collapsible",     id: "collapsible",  group: "Layout & Structure" },
      { title: "Scroll Area",     id: "scroll-area",  group: "Layout & Structure" },
      { title: "Separator",       id: "separator",    group: "Layout & Structure" },
      { title: "Table",           id: "table",        group: "Layout & Structure" },
      /* ── Navigation ─────────────────────────────────────── */
      { title: "Breadcrumb",      id: "breadcrumb",   group: "Navigation" },
      { title: "Navigation Menu", id: "nav-menu",     group: "Navigation" },
      { title: "Pagination",      id: "pagination",   group: "Navigation" },
      { title: "Profile Nav",     id: "profile-nav",  group: "Navigation",        label: "new"  },
      { title: "Top Nav",         id: "top-nav",      group: "Navigation",        label: "new"  },
      { title: "Mobile Menu",     id: "mobile-menu",  group: "Navigation",        label: "new"  },
      { title: "Website Navigation",   id: "website-nav",      group: "Navigation", label: "new"  },
      /* ── Inputs & Forms ─────────────────────────────────── */
      { title: "Checkbox",        id: "checkbox",     group: "Inputs & Forms" },
      { title: "Color Picker",    id: "color-picker", group: "Inputs & Forms",    label: "new"  },
      { title: "Formatting Toolbar", id: "formatting-toolbar", group: "Inputs & Forms", label: "new" },
      { title: "Input",           id: "input",        group: "Inputs & Forms" },
      { title: "Kbd",             id: "kbd",          group: "Inputs & Forms",    label: "new"  },
      { title: "Label",           id: "label",        group: "Inputs & Forms" },
      { title: "Radio Group",     id: "radio-group",  group: "Inputs & Forms" },
      { title: "Select",          id: "select",       group: "Inputs & Forms" },
      { title: "Slider",          id: "slider",       group: "Inputs & Forms" },
      { title: "Stepper",         id: "stepper",      group: "Inputs & Forms",    label: "new"  },
      { title: "Switch",          id: "switch",       group: "Inputs & Forms" },
      { title: "Pill Tabs",        id: "pill-tabs",    group: "Inputs & Forms",    label: "new"  },
      { title: "Tabs",            id: "tabs",         group: "Inputs & Forms" },
      { title: "Textarea",        id: "textarea",     group: "Inputs & Forms" },
      { title: "Toggle",          id: "toggle",       group: "Inputs & Forms" },
      { title: "Toggle Group",    id: "toggle-group", group: "Inputs & Forms" },
      /* ── Overlays & Popups ──────────────────────────────── */
      { title: "Alert Dialog",    id: "alert-dialog", group: "Overlays & Popups" },
      { title: "Coaching Tips",   id: "coach-tips",   group: "Overlays & Popups", label: "new"  },
      { title: "Command",         id: "command",      group: "Overlays & Popups", label: "new"  },
      { title: "Context Menu",    id: "context-menu", group: "Overlays & Popups" },
      { title: "Dialog",          id: "dialog",       group: "Overlays & Popups" },
      { title: "Dropdown Menu",   id: "dropdown",     group: "Overlays & Popups" },
      { title: "Hover Card",      id: "hover-card",   group: "Overlays & Popups" },
      { title: "Popover",         id: "popover",      group: "Overlays & Popups" },
      { title: "Privacy Banner",  id: "privacy-banner", group: "Overlays & Popups", label: "new"  },
      { title: "Sheet",           id: "sheet",        group: "Overlays & Popups" },
      { title: "Tooltip",         id: "tooltip",      group: "Overlays & Popups" },
      /* ── Feedback & Status ──────────────────────────────── */
      { title: "Alert",           id: "alert",        group: "Feedback & Status" },
      { title: "Notification",    id: "notification", group: "Feedback & Status", label: "new" },
      { title: "Progress",        id: "progress",     group: "Feedback & Status" },
      { title: "Skeleton",        id: "skeleton",     group: "Feedback & Status" },
      { title: "Toast",           id: "toast",        group: "Feedback & Status", label: "beta" },
      /* ── Actions ────────────────────────────────────────── */
      { title: "Button",          id: "button",       group: "Actions" },
      /* ── Display ────────────────────────────────────────── */
      { title: "Avatar",          id: "avatar",       group: "Display" },
      { title: "Badge",           id: "badge",        group: "Display",           label: "new"  },
      { title: "Bottom Glass",    id: "bottom-glass", group: "Display",           label: "new"  },
      { title: "Calendar",        id: "calendar",     group: "Display",           label: "new"  },
      { title: "Footer",          id: "footer",       group: "Display",           label: "new"  },
      /* ── Editor ─────────────────────────────────────── */
      { title: "Sidebar",        id: "style-sidebar",  group: "Editor", label: "new" },
      { title: "Top Navigation", id: "editor-top-nav", group: "Editor", label: "new" },
      /* ── Chatbot ─────────────────────────────────────── */
      { title: "Stampy Chatbot",  id: "stampy-chatbot",         group: "Chatbot", label: "new" },
      { title: "Overflow Menus",  id: "chatbot-overflow-menus", group: "Chatbot", label: "new" },
      { title: "Chat Header",     id: "chatbot-header",         group: "Chatbot", label: "new" },
      { title: "Home Screen",     id: "chatbot-home-screen",    group: "Chatbot", label: "new" },
      { title: "Chat Input",      id: "chatbot-input",          group: "Chatbot", label: "new" },
      { title: "Chat Bubbles",    id: "chatbot-bubbles",        group: "Chatbot", label: "new" },
      { title: "Promotions",      id: "chatbot-promotions",     group: "Chatbot", label: "new" },
    ]
  },
  {
    title: "Blocks", items: [
      { title: "Promo Blocks",    id: "promo-blocks",    label: "new" },
      { title: "FAQ",             id: "faq-block",       label: "new" },
      { title: "App Showcase",    id: "app-showcase",    label: "new" },
      { title: "Testimonial",     id: "testimonial",     label: "new" },
      { title: "SEO Columns",     id: "seo-columns",     label: "new" },
      { title: "USP Grid",        id: "usp-grid",        label: "new" },
      { title: "Announcement Bar", id: "announcement-bar", label: "new" },
      { title: "Closing Section", id: "cta-band",        label: "new" },
      { title: "Deals",           id: "deals",           label: "new" },
      { title: "Format Band",     id: "format-band",     label: "new" },
    ]
  },
];

export const ALL_ITEMS = NAV.flatMap(g => g.items);
