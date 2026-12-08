// ── Radix / shadcn primitives ────────────────────────────────────────────────
export * from './app/components/ui/accordion';
export * from './app/components/ui/alert-dialog';
export * from './app/components/ui/alert';
export * from './app/components/ui/aspect-ratio';
export * from './app/components/ui/avatar';
export * from './app/components/ui/badge';
export * from './app/components/ui/breadcrumb';
export * from './app/components/ui/button';
export * from './app/components/ui/calendar';
export * from './app/components/ui/card';
export * from './app/components/ui/carousel';
export * from './app/components/ui/chart';
export * from './app/components/ui/checkbox';
export * from './app/components/ui/collapsible';
export * from './app/components/ui/command';
export * from './app/components/ui/context-menu';
export * from './app/components/ui/dialog';
export * from './app/components/ui/drawer';
export * from './app/components/ui/dropdown-menu';
export * from './app/components/ui/form';
export * from './app/components/ui/hover-card';
export * from './app/components/ui/input-otp';
export * from './app/components/ui/input';
export * from './app/components/ui/label';
export * from './app/components/ui/menubar';
export * from './app/components/ui/navigation-menu';
export * from './app/components/ui/pagination';
export * from './app/components/ui/popover';
export * from './app/components/ui/progress';
export * from './app/components/ui/radio-group';
export * from './app/components/ui/resizable';
export * from './app/components/ui/scroll-area';
export * from './app/components/ui/select';
export * from './app/components/ui/separator';
export * from './app/components/ui/sheet';
export * from './app/components/ui/sidebar';
export * from './app/components/ui/skeleton';
export * from './app/components/ui/slider';
export * from './app/components/ui/sonner';
export * from './app/components/ui/switch';
export * from './app/components/ui/table';
export * from './app/components/ui/tabs';
export * from './app/components/ui/textarea';
export * from './app/components/ui/toggle-group';
export * from './app/components/ui/toggle';
export * from './app/components/ui/tooltip';

// ── HeartStamp components ────────────────────────────────────────────────────
export * from './app/components/ui/btn';
export * from './app/components/ui/hs-brand-btn';
export * from './app/components/ui/hs-acc';
export * from './app/components/ui/hs-alrt';
export * from './app/components/ui/hs-avt';
export * from './app/components/ui/hs-bdg';
export * from './app/components/ui/hs-brd';
export * from './app/components/ui/hs-cal';
export * from './app/components/ui/hs-cbx';
// Promo Blocks — the seasonal bands. PromoBand is the shared engine;
// each season is a preset of it.
export * from './app/components/blocks/hs-promo-band';
export * from './app/components/blocks/hs-christmas-promo';
export * from './app/components/blocks/hs-thanksgiving-promo';
export * from './app/components/blocks/hs-independence-promo';
export * from './app/components/blocks/hs-halloween-promo';
export * from './app/components/blocks/hs-valentines-promo';
export * from './app/components/blocks/hs-new-year-promo';
export * from './app/components/blocks/hs-faq';
export * from './app/components/blocks/hs-app-showcase';
export * from './app/components/blocks/hs-seo-columns';
export * from './app/components/blocks/hs-testimonial';
export * from './app/components/blocks/hs-usp-grid';
export * from './app/components/blocks/hs-announcement-bar';
export * from './app/components/blocks/hs-cta-band';
export * from './app/components/blocks/hs-website-footer';
export * from './app/components/blocks/hs-deals';
export * from './app/components/blocks/hs-format-band';
export * from './app/components/ui/hs-privacy-banner';
export * from './app/components/ui/hs-bottom-glass';
export * from './app/components/ui/hs-reveal';
export * from './app/components/ui/hs-cmd';
// hs-collapsible exports a simplified Collapsible that conflicts with the Radix primitive above;
// re-export under HsCollapsible to preserve both without ambiguity.
export { Collapsible as HsCollapsible } from './app/components/ui/hs-collapsible';
export * from './app/components/ui/hs-coach-tips';
export * from './app/components/ui/hs-color-picker';
export * from './app/components/ui/hs-crd';
export * from './app/components/ui/hs-ctx-menu';
export * from './app/components/ui/hs-dd-menu';
export * from './app/components/ui/hs-dlg';
export * from './app/components/ui/hs-editor-nav';
export * from './app/components/ui/hs-emoji-data';
export * from './app/components/ui/hs-emoji-picker';
export * from './app/components/ui/hs-fmt-toolbar';
export * from './app/components/ui/hs-grid-overlay';
export * from './app/components/ui/hs-font-picker';
export * from './app/components/ui/hs-link-btn-editor';
export * from './app/components/ui/hs-link-editor';
export * from './app/components/ui/hs-popover-kit';
export * from './app/components/ui/hs-popover-notch';
export * from './app/components/ui/hs-social-handles';
export * from './app/components/ui/hs-social-icons';
export * from './app/components/ui/hs-footer';
export * from './app/components/ui/hs-hvr-card';
export * from './app/components/ui/hs-inp';
export * from './app/components/ui/hs-kbd';
export * from './app/components/ui/hs-lbl';
export * from './app/components/ui/hs-logo';
export * from './app/components/ui/hs-nav';
export * from './app/components/ui/hs-pgn';
export * from './app/components/ui/hs-pill-tabs';
export * from './app/components/ui/hs-ppvr';
export * from './app/components/ui/hs-prg';
export * from './app/components/ui/hs-rdo';
export * from './app/components/ui/hs-scroll-box';
export * from './app/components/ui/hs-sel';
export * from './app/components/ui/hs-sep';
export * from './app/components/ui/hs-sht';
export * from './app/components/ui/hs-skl';
export * from './app/components/ui/hs-sldr';
export * from './app/components/ui/hs-swt';
export * from './app/components/ui/hs-tarea';
export * from './app/components/ui/hs-tbl';
export * from './app/components/ui/hs-tgl';
export * from './app/components/ui/hs-tip';
export * from './app/components/ui/hs-motion-utils';
export * from './app/components/ui/hs-content-card';
export * from './app/components/ui/hs-referral-card';
export * from './app/components/ui/hs-wallet';
export * from './app/components/ui/hs-payment-method-card';
export * from './app/components/ui/hs-shipping-method-card';
export * from './app/components/ui/hs-checkout-upsell-card';
export * from './app/components/ui/hs-order-summary-card';
export * from './app/components/ui/hs-website-nav';
export * from './app/components/ui/hs-website-nav-v2'; /* testing phase */
export * from './app/components/ui/hs-notifications';
export * from './app/components/ui/hs-mega-menu-data';
// Mobile mega menu: drawer, rows, banner, occasion thumbs, filter chips,
// listing cross link and the floating tab bar.
export * from './app/components/ui/hs-menu-drawer';
export * from './app/components/ui/hs-menu-row';
export * from './app/components/ui/hs-menu-banner';
export * from './app/components/ui/hs-occasion-thumb';
export * from './app/components/ui/hs-filter-chip';
export * from './app/components/ui/hs-listing-cross-link';
export * from './app/components/ui/hs-floating-tab-bar';
export * from './app/components/ui/profile-nav';
export * from './app/components/ui/stepper';

// ── Stampy Chatbot ───────────────────────────────────────────────────────────
// Public types consumed by StampyChatbot and its sub-components
export * from './app/components/ui/hs-chat-types';
// StampyChatbot + all sub-components (panels, inputs, bubbles, menus)
export * from './app/components/ui/hs-stampy-chat';
// Stampy Promotions — swipeable card deck shown while card is generating
export * from './app/components/ui/hs-stampy-promotions';

// ── Style Sidebar (desktop + mobile) ────────────────────────────────────────
export * from './app/components/ui/hs-style-sidebar';

// ── Usage beacon ────────────────────────────────────────────────────────────
// Off until an app calls configureUsage(); reports to the health dashboard
export { configureUsage, type UsageConfig } from './usage';
