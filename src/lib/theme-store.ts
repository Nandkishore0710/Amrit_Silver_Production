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

// ─── Default Production Theme (Amrit Wine) ──────────────────────────────────
export const DEFAULT_THEME: ThemeColors = {
  // Global & Core Palette
  background: "#6B1A3A",
  foreground: "#FAF7F2",
  "body-bg": "#6B1A3A",
  card: "#8B294F",
  "card-foreground": "#FAF7F2",
  primary: "#FAF7F2",
  "primary-foreground": "#6B1A3A",
  secondary: "#8B294F",
  "secondary-foreground": "#FAF7F2",
  accent: "#D4AF37",
  "accent-foreground": "#4A0E24",
  muted: "#8B294F",
  "muted-foreground": "#EDE7DF",
  border: "rgba(250, 247, 242, 0.2)",
  gold: "#D4AF37",
  "gold-soft": "#E6CA65",
  silver: "#C0C0C0",
  wine: "#6B1A3A",
  "wine-dark": "#4A0E24",
  "wine-light": "#8B294F",

  // Navigation Bar
  "nav-bg": "rgba(107, 26, 58, 0.85)",
  "nav-text": "#FAF7F2",
  "nav-hover": "#D4AF37",
  "nav-border": "rgba(250, 247, 242, 0.2)",

  // Hero Section
  "hero-bg": "#6B1A3A",
  "hero-heading": "#FAF7F2",
  "hero-accent": "#D4AF37",
  "hero-text": "#EDE7DF",
  "hero-cta": "#FAF7F2",

  // Marquee Banners
  "marquee-bg": "#4A0E24",
  "marquee-text": "#FAF7F2",
  "marquee-dot": "#D4AF37",

  // Collections / Best Sellers
  "collections-bg": "#6B1A3A",
  "collections-heading": "#FAF7F2",
  "collection-card-bg": "#FFFFFF",
  "collection-card-title": "#FAF7F2",
  "collection-card-text": "#EDE7DF",
  "collection-link": "#FAF7F2",

  // Craft & Atelier Story
  "craft-bg": "#6B1A3A",
  "craft-heading": "#FAF7F2",
  "craft-text": "#EDE7DF",
  "craft-stat": "#D4AF37",

  // Ethos / Brand Grid
  "ethos-bg": "#6B1A3A",
  "ethos-watermark": "rgba(250, 247, 242, 0.06)",

  // Testimonials Marquee
  "testimonials-bg": "#4A0E24",
  "testimonial-quote": "#FAF7F2",
  "testimonial-author": "#EDE7DF",

  // Footer & Enquiries
  "footer-bg": "#6B1A3A",
  "footer-heading": "#FAF7F2",
  "footer-accent": "#D4AF37",
  "footer-link": "#D4AF37",
  "footer-copy": "#EDE7DF",

  // Products Catalog
  "catalog-bg": "#6B1A3A",
  "catalog-title": "#FAF7F2",
  "catalog-price": "#D4AF37",
  "catalog-card-bg": "#FFFFFF",
  "catalog-card-border": "rgba(255, 255, 255, 0.6)",
  "catalog-filter-active": "#FAF7F2",
  "catalog-filter-inactive": "#EDE7DF",
  "catalog-cta-bg": "#4A0E24",

  // Product Details Page
  "detail-bg": "#6B1A3A",
  "detail-title": "#FAF7F2",
  "detail-price": "#D4AF37",
  "detail-selector-bg": "#8B294F",
  "detail-selector-text": "#FAF7F2",
  "detail-btn-bg": "#FAF7F2",
  "detail-btn-text": "#4A0E24",

  // Cart Page
  "cart-bg": "#6B1A3A",
  "cart-card-bg": "#8B294F",
  "cart-checkout-bg": "#D4AF37",
  "cart-checkout-text": "#4A0E24",
};

// ─── Premade Theme Presets ───────────────────────────────────────────────────
export const PREMADE_THEMES: ThemePreset[] = [
  {
    id: "amrit-wine",
    name: "Amrit Wine (Default)",
    description: "The original deep wine & royal gold heirloom palette.",
    colors: { ...DEFAULT_THEME },
    isDefault: true,
  },
  {
    id: "midnight-sapphire",
    name: "Midnight Sapphire",
    description: "Deep luxury midnight blue with glowing champagne gold.",
    colors: {
      ...DEFAULT_THEME,
      background: "#0B1329",
      foreground: "#F8FAFC",
      "body-bg": "#0B1329",
      card: "#16203D",
      "card-foreground": "#F8FAFC",
      primary: "#F8FAFC",
      "primary-foreground": "#0B1329",
      secondary: "#1E2C52",
      "secondary-foreground": "#F8FAFC",
      accent: "#E2BA55",
      "accent-foreground": "#0B1329",
      muted: "#16203D",
      "muted-foreground": "#CBD5E1",
      border: "rgba(248, 250, 252, 0.18)",
      gold: "#E2BA55",
      "gold-soft": "#F3D382",
      wine: "#0B1329",
      "wine-dark": "#070C1A",
      "wine-light": "#16203D",
      "nav-bg": "rgba(11, 19, 41, 0.85)",
      "marquee-bg": "#070C1A",
      "testimonials-bg": "#070C1A",
      "footer-bg": "#0B1329",
      "catalog-bg": "#0B1329",
      "catalog-cta-bg": "#070C1A",
      "detail-bg": "#0B1329",
      "detail-selector-bg": "#16203D",
      "cart-bg": "#0B1329",
      "cart-card-bg": "#16203D",
      "cart-checkout-bg": "#E2BA55",
      "cart-checkout-text": "#0B1329",
    },
  },
  {
    id: "emerald-heritage",
    name: "Emerald Heritage",
    description: "Imperial forest green with warm antique gold and ivory.",
    colors: {
      ...DEFAULT_THEME,
      background: "#0D211A",
      foreground: "#FDFBF7",
      "body-bg": "#0D211A",
      card: "#17362B",
      "card-foreground": "#FDFBF7",
      primary: "#FDFBF7",
      "primary-foreground": "#0D211A",
      secondary: "#214A3B",
      "secondary-foreground": "#FDFBF7",
      accent: "#DDB85A",
      "accent-foreground": "#0D211A",
      muted: "#17362B",
      "muted-foreground": "#D1E2DA",
      border: "rgba(253, 251, 247, 0.18)",
      gold: "#DDB85A",
      "gold-soft": "#EBD088",
      wine: "#0D211A",
      "wine-dark": "#07130F",
      "wine-light": "#17362B",
      "nav-bg": "rgba(13, 33, 26, 0.85)",
      "marquee-bg": "#07130F",
      "testimonials-bg": "#07130F",
      "footer-bg": "#0D211A",
      "catalog-bg": "#0D211A",
      "catalog-cta-bg": "#07130F",
      "detail-bg": "#0D211A",
      "detail-selector-bg": "#17362B",
      "cart-bg": "#0D211A",
      "cart-card-bg": "#17362B",
      "cart-checkout-bg": "#DDB85A",
      "cart-checkout-text": "#0D211A",
    },
  },
  {
    id: "obsidian-rose",
    name: "Obsidian & Rose",
    description: "Sleek jet-black obsidian paired with warm rose gold.",
    colors: {
      ...DEFAULT_THEME,
      background: "#121214",
      foreground: "#F5F5F7",
      "body-bg": "#121214",
      card: "#202024",
      "card-foreground": "#F5F5F7",
      primary: "#F5F5F7",
      "primary-foreground": "#121214",
      secondary: "#2C2C32",
      "secondary-foreground": "#F5F5F7",
      accent: "#E59E87",
      "accent-foreground": "#121214",
      muted: "#202024",
      "muted-foreground": "#A1A1AA",
      border: "rgba(245, 245, 247, 0.15)",
      gold: "#E59E87",
      "gold-soft": "#F2BAA9",
      wine: "#121214",
      "wine-dark": "#09090A",
      "wine-light": "#202024",
      "nav-bg": "rgba(18, 18, 20, 0.85)",
      "marquee-bg": "#09090A",
      "testimonials-bg": "#09090A",
      "footer-bg": "#121214",
      "catalog-bg": "#121214",
      "catalog-cta-bg": "#09090A",
      "detail-bg": "#121214",
      "detail-selector-bg": "#202024",
      "cart-bg": "#121214",
      "cart-card-bg": "#202024",
      "cart-checkout-bg": "#E59E87",
      "cart-checkout-text": "#121214",
    },
  },
  {
    id: "royal-velvet",
    name: "Royal Velvet",
    description: "Regal deep amethyst violet with polished silver and platinum.",
    colors: {
      ...DEFAULT_THEME,
      background: "#220D33",
      foreground: "#FAF5FF",
      "body-bg": "#220D33",
      card: "#371A52",
      "card-foreground": "#FAF5FF",
      primary: "#FAF5FF",
      "primary-foreground": "#220D33",
      secondary: "#4C2470",
      "secondary-foreground": "#FAF5FF",
      accent: "#DFB0FF",
      "accent-foreground": "#220D33",
      muted: "#371A52",
      "muted-foreground": "#D8B4FE",
      border: "rgba(250, 245, 255, 0.18)",
      gold: "#DFB0FF",
      "gold-soft": "#EAC6FF",
      wine: "#220D33",
      "wine-dark": "#160722",
      "wine-light": "#371A52",
      "nav-bg": "rgba(34, 13, 51, 0.85)",
      "marquee-bg": "#160722",
      "testimonials-bg": "#160722",
      "footer-bg": "#220D33",
      "catalog-bg": "#220D33",
      "catalog-cta-bg": "#160722",
      "detail-bg": "#220D33",
      "detail-selector-bg": "#371A52",
      "cart-bg": "#220D33",
      "cart-card-bg": "#371A52",
      "cart-checkout-bg": "#DFB0FF",
      "cart-checkout-text": "#220D33",
    },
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
const THEME_KEY = "amrit-admin-theme-v2";
const CUSTOM_THEMES_KEY = "amrit-admin-custom-themes-v2";

export function loadTheme(): ThemeColors {
  if (typeof window === "undefined") return { ...DEFAULT_THEME };
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge with default theme to ensure any new keys are present
      return { ...DEFAULT_THEME, ...parsed };
    }
  } catch {}
  return { ...DEFAULT_THEME };
}

export function saveTheme(colors: ThemeColors): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_KEY, JSON.stringify(colors));
}

export function resetTheme(): ThemeColors {
  if (typeof window === "undefined") return { ...DEFAULT_THEME };
  localStorage.removeItem(THEME_KEY);
  return { ...DEFAULT_THEME };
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
