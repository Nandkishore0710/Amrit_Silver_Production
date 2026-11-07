/**
 * Theme Store — manages granular component-level and global CSS variable theming.
 * Uses standard HEX / RGB / CSS colors with zero conversion bugs.
 * Fully persistent with localStorage and instant DOM application.
 */

export interface ThemeColors {
  // Global & Core Palette
  background: string;
  foreground: string;
  "body-bg": string;
  card: string;
  "card-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  accent: string;
  "accent-foreground": string;
  muted: string;
  "muted-foreground": string;
  border: string;
  gold: string;
  "gold-soft": string;
  silver: string;
  wine: string;
  "wine-dark": string;
  "wine-light": string;

  // Component: Navigation Bar
  "nav-bg": string;
  "nav-text": string;
  "nav-hover": string;
  "nav-border": string;

  // Component: Hero Section
  "hero-bg": string;
  "hero-heading": string;
  "hero-accent": string;
  "hero-text": string;
  "hero-cta": string;

  // Component: Marquee Banners
  "marquee-bg": string;
  "marquee-text": string;
  "marquee-dot": string;

  // Component: Collections / Best Sellers
  "collections-bg": string;
  "collections-heading": string;
  "collection-card-bg": string;
  "collection-card-title": string;
  "collection-card-text": string;
  "collection-link": string;

  // Component: Craft & Atelier Story
  "craft-bg": string;
  "craft-heading": string;
  "craft-text": string;
  "craft-stat": string;

  // Component: Ethos / Brand Grid
  "ethos-bg": string;
  "ethos-watermark": string;

  // Component: Testimonials Marquee
  "testimonials-bg": string;
  "testimonial-quote": string;
  "testimonial-author": string;

  // Component: Footer & Enquiries
  "footer-bg": string;
  "footer-heading": string;
  "footer-accent": string;
  "footer-link": string;
  "footer-copy": string;

  // Component: Products Catalog (/products)
  "catalog-bg": string;
  "catalog-title": string;
  "catalog-price": string;
  "catalog-card-bg": string;
  "catalog-card-border": string;
  "catalog-filter-active": string;
  "catalog-filter-inactive": string;
  "catalog-cta-bg": string;

  // Component: Product Details Page
  "detail-bg": string;
  "detail-title": string;
  "detail-price": string;
  "detail-selector-bg": string;
  "detail-selector-text": string;
  "detail-btn-bg": string;
  "detail-btn-text": string;

  // Component: Cart Page
  "cart-bg": string;
  "cart-card-bg": string;
  "cart-checkout-bg": string;
  "cart-checkout-text": string;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
  isDefault?: boolean;
}

// Helper to construct a complete, 100% unified theme where every component matches
export function buildFullPalette(opts: {
  bg: string;
  bgDark: string;
  card: string;
  fg: string;
  fgMuted: string;
  accent: string;
  accentSoft: string;
  border?: string;
  collectionCardBg?: string;
}): ThemeColors {
  const border = opts.border || "rgba(255, 255, 255, 0.18)";
  const collectionCardBg = opts.collectionCardBg || "#FFFFFF";

  return {
    background: opts.bg,
    foreground: opts.fg,
    "body-bg": opts.bg,
    card: opts.card,
    "card-foreground": opts.fg,
    primary: opts.fg,
    "primary-foreground": opts.bgDark,
    secondary: opts.card,
    "secondary-foreground": opts.fg,
    accent: opts.accent,
    "accent-foreground": opts.bgDark,
    muted: opts.card,
    "muted-foreground": opts.fgMuted,
    border,
    gold: opts.accent,
    "gold-soft": opts.accentSoft,
    silver: "#C0C0C0",
    wine: opts.bg,
    "wine-dark": opts.bgDark,
    "wine-light": opts.card,

    // Navigation Bar
    "nav-bg": opts.bg,
    "nav-text": opts.fg,
    "nav-hover": opts.accent,
    "nav-border": border,

    // Hero Section
    "hero-bg": opts.bg,
    "hero-heading": opts.fg,
    "hero-accent": opts.accent,
    "hero-text": opts.fgMuted,
    "hero-cta": opts.fg,

    // Marquee Banners
    "marquee-bg": opts.bgDark,
    "marquee-text": opts.fg,
    "marquee-dot": opts.accent,

    // Collections / Best Sellers
    "collections-bg": opts.bg,
    "collections-heading": opts.fg,
    "collection-card-bg": collectionCardBg,
    "collection-card-title": opts.fg,
    "collection-card-text": opts.fgMuted,
    "collection-link": opts.fg,

    // Craft & Story
    "craft-bg": opts.bgDark,
    "craft-heading": opts.fg,
    "craft-text": opts.fgMuted,
    "craft-stat": opts.accent,

    // Ethos / Brand Grid
    "ethos-bg": opts.bg,
    "ethos-watermark": "rgba(255, 255, 255, 0.06)",

    // Testimonials Marquee
    "testimonials-bg": opts.bgDark,
    "testimonial-quote": opts.fg,
    "testimonial-author": opts.fgMuted,

    // Footer & Enquiries
    "footer-bg": opts.bg,
    "footer-heading": opts.fg,
    "footer-accent": opts.accent,
    "footer-link": opts.accent,
    "footer-copy": opts.fgMuted,

    // Products Catalog (/products)
    "catalog-bg": opts.bg,
    "catalog-title": opts.fg,
    "catalog-price": opts.accent,
    "catalog-card-bg": collectionCardBg,
    "catalog-card-border": border,
    "catalog-filter-active": opts.fg,
    "catalog-filter-inactive": opts.fgMuted,
    "catalog-cta-bg": opts.bgDark,

    // Product Details Page
    "detail-bg": opts.bg,
    "detail-title": opts.fg,
    "detail-price": opts.accent,
    "detail-selector-bg": opts.card,
    "detail-selector-text": opts.fg,
    "detail-btn-bg": opts.fg,
    "detail-btn-text": opts.bgDark,

    // Cart Page
    "cart-bg": opts.bg,
    "cart-card-bg": opts.card,
    "cart-checkout-bg": opts.accent,
    "cart-checkout-text": opts.bgDark,
  };
}

// ─── Default Production Theme (Amrit Wine) ──────────────────────────────────
export const DEFAULT_THEME: ThemeColors = buildFullPalette({
  bg: "#6B1A3A",
  bgDark: "#4A0E24",
  card: "#8B294F",
  fg: "#FAF7F2",
  fgMuted: "#EDE7DF",
  accent: "#D4AF37",
  accentSoft: "#E6CA65",
  border: "rgba(250, 247, 242, 0.2)",
  collectionCardBg: "#FFFFFF",
});

// ─── Live Festive Theme (Shubh Deepawali - Auspicious Ruby Vermillion & 24K Gold) ──
export const FESTIVE_DIWALI_THEME: ThemeColors = buildFullPalette({
  bg: "#3E0613",
  bgDark: "#26030B",
  card: "#580A1F",
  fg: "#FFFBF2",
  fgMuted: "#FDE68A",
  accent: "#FFB800",
  accentSoft: "#FDE047",
  border: "rgba(255, 184, 0, 0.28)",
  collectionCardBg: "#FFFFFF",
});

// ─── Premade Theme Presets ───────────────────────────────────────────────────
export const PREMADE_THEMES: ThemePreset[] = [
  {
    id: "diwali-festive",
    name: "Shubh Deepawali (Festive Ruby & 24K Gold)",
    description: "Auspicious deep ruby vermillion with shimmering 24K festive gold and warm diya flame glow.",
    colors: { ...FESTIVE_DIWALI_THEME },
    isDefault: true,
  },
  {
    id: "amrit-wine",
    name: "Amrit Wine (Classic)",
    description: "The original deep wine & royal gold heirloom palette.",
    colors: { ...DEFAULT_THEME },
  },
  {
    id: "midnight-sapphire",
    name: "Midnight Sapphire",
    description: "Deep luxury midnight blue with glowing champagne gold.",
    colors: buildFullPalette({
      bg: "#0B1329",
      bgDark: "#060A17",
      card: "#16203D",
      fg: "#F8FAFC",
      fgMuted: "#CBD5E1",
      accent: "#E2BA55",
      accentSoft: "#F3D382",
      border: "rgba(248, 250, 252, 0.18)",
    }),
  },
  {
    id: "emerald-heritage",
    name: "Emerald Heritage",
    description: "Imperial forest green with warm antique gold and ivory.",
    colors: buildFullPalette({
      bg: "#0D211A",
      bgDark: "#06130E",
      card: "#17362B",
      fg: "#FDFBF7",
      fgMuted: "#D1E2DA",
      accent: "#DDB85A",
      accentSoft: "#EBD088",
      border: "rgba(253, 251, 247, 0.18)",
    }),
  },
  {
    id: "obsidian-rose",
    name: "Obsidian & Rose",
    description: "Sleek jet-black obsidian paired with warm rose gold.",
    colors: buildFullPalette({
      bg: "#121214",
      bgDark: "#080809",
      card: "#202024",
      fg: "#F5F5F7",
      fgMuted: "#A1A1AA",
      accent: "#E59E87",
      accentSoft: "#F2BAA9",
      border: "rgba(245, 245, 247, 0.15)",
    }),
  },
  {
    id: "royal-velvet",
    name: "Royal Velvet",
    description: "Regal deep amethyst violet with polished silver and platinum.",
    colors: buildFullPalette({
      bg: "#220D33",
      bgDark: "#13061D",
      card: "#371A52",
      fg: "#FAF5FF",
      fgMuted: "#D8B4FE",
      accent: "#DFB0FF",
      accentSoft: "#EAC6FF",
      border: "rgba(250, 245, 255, 0.18)",
    }),
  },
];

// ─── Component Categories for Theme Editor ───────────────────────────────────
export const COMPONENT_SECTIONS = [
  {
    id: "nav",
    name: "Navigation Bar",
    description: "Header navigation, logo text, hover states and borders",
    fields: [
      { key: "nav-bg", label: "Navbar Background" },
      { key: "nav-text", label: "Navbar Text & Logo" },
      { key: "nav-hover", label: "Link Hover Color" },
      { key: "nav-border", label: "Bottom Border Line" },
    ],
  },
  {
    id: "hero",
    name: "Hero Section",
    description: "Top banner with 'Heirloom in silver' headline",
    fields: [
      { key: "hero-bg", label: "Hero Background" },
      { key: "hero-heading", label: "Main Headline ('Heirloom')" },
      { key: "hero-accent", label: "Script Accent ('in silver.')" },
      { key: "hero-text", label: "Paragraph Description" },
      { key: "hero-cta", label: "'See all designs' Link" },
    ],
  },
  {
    id: "marquee",
    name: "Marquee Banners",
    description: "Scrolling ribbon ('Handcrafted • 925 Silver • Heirloom...')",
    fields: [
      { key: "marquee-bg", label: "Marquee Ribbon Background" },
      { key: "marquee-text", label: "Words Text Color" },
      { key: "marquee-dot", label: "Bullet Accent Color (•)" },
    ],
  },
  {
    id: "collections",
    name: "Best Sellers / Collections",
    description: "Cards showing featured silver phone cover collections",
    fields: [
      { key: "collections-bg", label: "Section Background" },
      { key: "collections-heading", label: "Section Title" },
      { key: "collection-card-bg", label: "Card Frame Background" },
      { key: "collection-card-title", label: "Card Title" },
      { key: "collection-card-text", label: "Card Description" },
      { key: "collection-link", label: "'View pieces' Link Color" },
    ],
  },
  {
    id: "craft",
    name: "Craft & Story Section",
    description: "Silversmith artisan story, photos, and statistics",
    fields: [
      { key: "craft-bg", label: "Section Background" },
      { key: "craft-heading", label: "Headings" },
      { key: "craft-text", label: "Body Text" },
      { key: "craft-stat", label: "Stats & Numbers Accent" },
    ],
  },
  {
    id: "ethos",
    name: "Ethos & Brand Grid",
    description: "The promise grid and watermark banner",
    fields: [
      { key: "ethos-bg", label: "Section Background" },
      { key: "ethos-watermark", label: "Watermark Outline Text" },
    ],
  },
  {
    id: "testimonials",
    name: "Testimonials Marquee",
    description: "Scrolling customer reviews from Rajasthan cities",
    fields: [
      { key: "testimonials-bg", label: "Marquee Background" },
      { key: "testimonial-quote", label: "Review Quote Text" },
      { key: "testimonial-author", label: "Customer Name & City" },
    ],
  },
  {
    id: "footer",
    name: "Footer & Enquiries",
    description: "Contact section, email, phone, Instagram, and copyright",
    fields: [
      { key: "footer-bg", label: "Footer Background" },
      { key: "footer-heading", label: "Headline ('Begin a private commission')" },
      { key: "footer-accent", label: "Script Accent ('private commission.')" },
      { key: "footer-link", label: "Email / Phone / Instagram Links" },
      { key: "footer-copy", label: "Copyright Bar Text" },
    ],
  },
  {
    id: "catalog",
    name: "Products Catalog (/products)",
    description: "Main phone covers shop page and category filters",
    fields: [
      { key: "catalog-bg", label: "Catalog Page Background" },
      { key: "catalog-filter-active", label: "Active Category Tab" },
      { key: "catalog-filter-inactive", label: "Inactive Category Tabs" },
      { key: "catalog-card-bg", label: "Product Card Frame Background" },
      { key: "catalog-title", label: "Product Title" },
      { key: "catalog-price", label: "Price Tag Color" },
      { key: "catalog-cta-bg", label: "Bespoke Commission Banner" },
    ],
  },
  {
    id: "detail",
    name: "Product Details Page",
    description: "Individual item view, device picker, and buy button",
    fields: [
      { key: "detail-bg", label: "Product Page Background" },
      { key: "detail-title", label: "Product Title" },
      { key: "detail-price", label: "Price Display" },
      { key: "detail-selector-bg", label: "Device Selector Dropdown" },
      { key: "detail-selector-text", label: "Device Selector Text" },
      { key: "detail-btn-bg", label: "Add to Commission Button" },
      { key: "detail-btn-text", label: "Button Text Color" },
    ],
  },
  {
    id: "cart",
    name: "Cart Page (/cart)",
    description: "Shopping bag, line items, and checkout button",
    fields: [
      { key: "cart-bg", label: "Cart Page Background" },
      { key: "cart-card-bg", label: "Cart Items Container" },
      { key: "cart-checkout-bg", label: "Commission Now Button" },
      { key: "cart-checkout-text", label: "Button Text" },
    ],
  },
  {
    id: "global",
    name: "Global Palette & Base",
    description: "Universal fallbacks for background, text, accent, and borders",
    fields: [
      { key: "background", label: "Base Site Background" },
      { key: "foreground", label: "Base Text Color" },
      { key: "accent", label: "Primary Accent (Gold)" },
      { key: "card", label: "Card Background" },
      { key: "border", label: "Border Color" },
      { key: "gold", label: "Gold Accent" },
      { key: "gold-soft", label: "Soft Gold" },
      { key: "wine", label: "Wine Base" },
      { key: "wine-dark", label: "Dark Wine Tint" },
      { key: "wine-light", label: "Light Wine Tint" },
    ],
  },
] as const;

// ─── Storage & DOM Application ───────────────────────────────────────────────
const THEME_KEY = "amrit-admin-theme-v3";
const CUSTOM_THEMES_KEY = "amrit-admin-custom-themes-v3";

export function loadTheme(): ThemeColors {
  if (typeof window === "undefined") return { ...FESTIVE_DIWALI_THEME };
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...FESTIVE_DIWALI_THEME, ...parsed };
    }
  } catch {}
  return { ...FESTIVE_DIWALI_THEME };
}

export function saveTheme(colors: ThemeColors): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_KEY, JSON.stringify(colors));
  window.dispatchEvent(new CustomEvent("amrit-theme-change", { detail: colors }));

  // Global cross-device broadcast to /api/config
  fetch("/api/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ theme: colors }),
  }).catch(() => {});
}

export function resetTheme(): ThemeColors {
  if (typeof window === "undefined") return { ...FESTIVE_DIWALI_THEME };
  localStorage.setItem(THEME_KEY, JSON.stringify(FESTIVE_DIWALI_THEME));
  window.dispatchEvent(new CustomEvent("amrit-theme-change", { detail: FESTIVE_DIWALI_THEME }));

  fetch("/api/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ theme: FESTIVE_DIWALI_THEME }),
  }).catch(() => {});

  return { ...FESTIVE_DIWALI_THEME };
}

export async function syncThemeWithServer(): Promise<ThemeColors | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/api/config", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { theme?: Record<string, string> };
    if (data?.theme && typeof data.theme === "object") {
      const merged: ThemeColors = { ...FESTIVE_DIWALI_THEME, ...data.theme };
      const current = localStorage.getItem(THEME_KEY);
      const stringified = JSON.stringify(merged);
      if (current !== stringified) {
        localStorage.setItem(THEME_KEY, stringified);
        applyThemeToDOM(merged);
        window.dispatchEvent(new CustomEvent("amrit-theme-change", { detail: merged }));
      }
      return merged;
    }
  } catch {}
  return null;
}

export function applyThemeToDOM(colors: ThemeColors): void {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  for (const [key, value] of Object.entries(colors)) {
    if (value) {
      root.style.setProperty(`--${key}`, value);
    }
  }
}

export function loadCustomThemes(): ThemePreset[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CUSTOM_THEMES_KEY);
    if (stored) return JSON.parse(stored) as ThemePreset[];
  } catch {}
  return [];
}

export function saveCustomThemes(themes: ThemePreset[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(themes));
}
