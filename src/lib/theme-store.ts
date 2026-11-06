/**
 * Theme Store — manages dynamic CSS variable theming with localStorage persistence.
 * Supports premade themes and one-click restore to default.
 */

export interface ThemeColors {
  // Core palette
  ivory: string;
  "ivory-soft": string;
  gold: string;
  "gold-soft": string;
  silver: string;

  // Wine scale
  wine: string;
  "wine-dark": string;
  "wine-light": string;
  "wine-muted": string;

  // Semantic tokens
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
  isDefault?: boolean;
}

// ─── The current production theme (the default) ──────────────────────────────
export const DEFAULT_THEME: ThemeColors = {
  ivory: "oklch(0.975 0.006 80)",
  "ivory-soft": "oklch(0.93 0.01 78)",
  gold: "oklch(0.74 0.10 78)",
  "gold-soft": "oklch(0.86 0.06 82)",
  silver: "oklch(0.72 0.008 90)",

  wine: "oklch(0.37 0.13 5)",
  "wine-dark": "oklch(0.30 0.11 5)",
  "wine-light": "oklch(0.44 0.12 5)",
  "wine-muted": "oklch(0.50 0.09 8)",

  background: "oklch(0.37 0.13 5)",
  foreground: "oklch(0.975 0.006 80)",
  card: "oklch(0.44 0.12 5)",
  "card-foreground": "oklch(0.975 0.006 80)",
  popover: "oklch(0.44 0.12 5)",
  "popover-foreground": "oklch(0.975 0.006 80)",
  primary: "oklch(0.975 0.006 80)",
  "primary-foreground": "oklch(0.37 0.13 5)",
  secondary: "oklch(0.44 0.12 5)",
  "secondary-foreground": "oklch(0.975 0.006 80)",
  muted: "oklch(0.44 0.12 5)",
  "muted-foreground": "oklch(0.93 0.01 78)",
  accent: "oklch(0.74 0.10 78)",
  "accent-foreground": "oklch(0.37 0.13 5)",
  destructive: "oklch(0.55 0.2 25)",
  border: "oklch(0.975 0.006 80 / 0.18)",
  input: "oklch(0.975 0.006 80 / 0.22)",
  ring: "oklch(0.74 0.10 78)",
};

// ─── Premade theme presets ───────────────────────────────────────────────────
export const PREMADE_THEMES: ThemePreset[] = [
  {
    id: "amrit-wine",
    name: "Amrit Wine (Default)",
    description: "The original deep wine & ivory palette — your current production theme.",
    colors: { ...DEFAULT_THEME },
    isDefault: true,
  },
  {
    id: "midnight-gold",
    name: "Midnight Gold",
    description: "Rich midnight blue with warm gold accents — elegant and luxurious.",
    colors: {
      ivory: "oklch(0.96 0.005 85)",
      "ivory-soft": "oklch(0.90 0.01 80)",
      gold: "oklch(0.78 0.12 75)",
      "gold-soft": "oklch(0.86 0.08 78)",
      silver: "oklch(0.72 0.008 90)",
      wine: "oklch(0.22 0.06 260)",
      "wine-dark": "oklch(0.16 0.05 260)",
      "wine-light": "oklch(0.30 0.06 260)",
      "wine-muted": "oklch(0.38 0.05 260)",
      background: "oklch(0.22 0.06 260)",
      foreground: "oklch(0.96 0.005 85)",
      card: "oklch(0.30 0.06 260)",
      "card-foreground": "oklch(0.96 0.005 85)",
      popover: "oklch(0.30 0.06 260)",
      "popover-foreground": "oklch(0.96 0.005 85)",
      primary: "oklch(0.96 0.005 85)",
      "primary-foreground": "oklch(0.22 0.06 260)",
      secondary: "oklch(0.30 0.06 260)",
      "secondary-foreground": "oklch(0.96 0.005 85)",
      muted: "oklch(0.30 0.06 260)",
      "muted-foreground": "oklch(0.90 0.01 80)",
      accent: "oklch(0.78 0.12 75)",
      "accent-foreground": "oklch(0.22 0.06 260)",
      destructive: "oklch(0.55 0.2 25)",
      border: "oklch(0.96 0.005 85 / 0.15)",
      input: "oklch(0.96 0.005 85 / 0.20)",
      ring: "oklch(0.78 0.12 75)",
    },
  },
  {
    id: "forest-ivory",
    name: "Forest & Ivory",
    description: "Deep forest green with warm cream — earthy and refined.",
    colors: {
      ivory: "oklch(0.97 0.008 85)",
      "ivory-soft": "oklch(0.92 0.012 82)",
      gold: "oklch(0.72 0.10 85)",
      "gold-soft": "oklch(0.84 0.07 85)",
      silver: "oklch(0.72 0.008 90)",
      wine: "oklch(0.30 0.08 155)",
      "wine-dark": "oklch(0.22 0.07 155)",
      "wine-light": "oklch(0.38 0.07 155)",
      "wine-muted": "oklch(0.45 0.06 155)",
      background: "oklch(0.30 0.08 155)",
      foreground: "oklch(0.97 0.008 85)",
      card: "oklch(0.38 0.07 155)",
      "card-foreground": "oklch(0.97 0.008 85)",
      popover: "oklch(0.38 0.07 155)",
      "popover-foreground": "oklch(0.97 0.008 85)",
      primary: "oklch(0.97 0.008 85)",
      "primary-foreground": "oklch(0.30 0.08 155)",
      secondary: "oklch(0.38 0.07 155)",
      "secondary-foreground": "oklch(0.97 0.008 85)",
      muted: "oklch(0.38 0.07 155)",
      "muted-foreground": "oklch(0.92 0.012 82)",
      accent: "oklch(0.72 0.10 85)",
      "accent-foreground": "oklch(0.30 0.08 155)",
      destructive: "oklch(0.55 0.2 25)",
      border: "oklch(0.97 0.008 85 / 0.18)",
      input: "oklch(0.97 0.008 85 / 0.22)",
      ring: "oklch(0.72 0.10 85)",
    },
  },
  {
    id: "charcoal-rose",
    name: "Charcoal & Rose",
    description: "Sophisticated dark charcoal with soft rose gold highlights.",
    colors: {
      ivory: "oklch(0.96 0.008 50)",
      "ivory-soft": "oklch(0.90 0.015 45)",
      gold: "oklch(0.72 0.08 40)",
      "gold-soft": "oklch(0.82 0.06 42)",
      silver: "oklch(0.72 0.008 90)",
      wine: "oklch(0.24 0.01 0)",
      "wine-dark": "oklch(0.18 0.008 0)",
      "wine-light": "oklch(0.32 0.012 0)",
      "wine-muted": "oklch(0.42 0.01 0)",
      background: "oklch(0.24 0.01 0)",
      foreground: "oklch(0.96 0.008 50)",
      card: "oklch(0.32 0.012 0)",
      "card-foreground": "oklch(0.96 0.008 50)",
      popover: "oklch(0.32 0.012 0)",
      "popover-foreground": "oklch(0.96 0.008 50)",
      primary: "oklch(0.96 0.008 50)",
      "primary-foreground": "oklch(0.24 0.01 0)",
      secondary: "oklch(0.32 0.012 0)",
      "secondary-foreground": "oklch(0.96 0.008 50)",
      muted: "oklch(0.32 0.012 0)",
      "muted-foreground": "oklch(0.90 0.015 45)",
      accent: "oklch(0.72 0.08 40)",
      "accent-foreground": "oklch(0.24 0.01 0)",
      destructive: "oklch(0.55 0.2 25)",
      border: "oklch(0.96 0.008 50 / 0.15)",
      input: "oklch(0.96 0.008 50 / 0.20)",
      ring: "oklch(0.72 0.08 40)",
    },
  },
  {
    id: "royal-purple",
    name: "Royal Purple",
    description: "Deep royal purple with pearl and gold — majestic and bold.",
    colors: {
      ivory: "oklch(0.97 0.006 300)",
      "ivory-soft": "oklch(0.92 0.012 295)",
      gold: "oklch(0.76 0.11 78)",
      "gold-soft": "oklch(0.86 0.07 80)",
      silver: "oklch(0.72 0.01 295)",
      wine: "oklch(0.28 0.12 300)",
      "wine-dark": "oklch(0.20 0.10 300)",
      "wine-light": "oklch(0.36 0.11 300)",
      "wine-muted": "oklch(0.44 0.08 300)",
      background: "oklch(0.28 0.12 300)",
      foreground: "oklch(0.97 0.006 300)",
      card: "oklch(0.36 0.11 300)",
      "card-foreground": "oklch(0.97 0.006 300)",
      popover: "oklch(0.36 0.11 300)",
      "popover-foreground": "oklch(0.97 0.006 300)",
      primary: "oklch(0.97 0.006 300)",
      "primary-foreground": "oklch(0.28 0.12 300)",
      secondary: "oklch(0.36 0.11 300)",
      "secondary-foreground": "oklch(0.97 0.006 300)",
      muted: "oklch(0.36 0.11 300)",
      "muted-foreground": "oklch(0.92 0.012 295)",
      accent: "oklch(0.76 0.11 78)",
      "accent-foreground": "oklch(0.28 0.12 300)",
      destructive: "oklch(0.55 0.2 25)",
      border: "oklch(0.97 0.006 300 / 0.18)",
      input: "oklch(0.97 0.006 300 / 0.22)",
      ring: "oklch(0.76 0.11 78)",
    },
  },
];

// ─── Storage helpers ─────────────────────────────────────────────────────────
const THEME_KEY = "amrit-admin-theme";
const CUSTOM_THEMES_KEY = "amrit-admin-custom-themes";

export function loadTheme(): ThemeColors {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return JSON.parse(stored) as ThemeColors;
  } catch {}
  return { ...DEFAULT_THEME };
}

export function saveTheme(colors: ThemeColors): void {
  localStorage.setItem(THEME_KEY, JSON.stringify(colors));
}

export function resetTheme(): ThemeColors {
  localStorage.removeItem(THEME_KEY);
  return { ...DEFAULT_THEME };
}

export function applyThemeToDOM(colors: ThemeColors): void {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(colors)) {
    root.style.setProperty(`--${key}`, value);
  }
}

export function removeThemeFromDOM(): void {
  const root = document.documentElement;
  for (const key of Object.keys(DEFAULT_THEME)) {
    root.style.removeProperty(`--${key}`);
  }
}

export function loadCustomThemes(): ThemePreset[] {
  try {
    const stored = localStorage.getItem(CUSTOM_THEMES_KEY);
    if (stored) return JSON.parse(stored) as ThemePreset[];
  } catch {}
  return [];
}

export function saveCustomThemes(themes: ThemePreset[]): void {
  localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(themes));
}

// Color groupings for the editor UI
export const COLOR_GROUPS = {
  "Core Palette": ["ivory", "ivory-soft", "gold", "gold-soft", "silver"] as const,
  "Base Colors": ["wine", "wine-dark", "wine-light", "wine-muted"] as const,
  "Backgrounds & Text": ["background", "foreground", "card", "card-foreground", "popover", "popover-foreground"] as const,
  "Primary & Secondary": ["primary", "primary-foreground", "secondary", "secondary-foreground"] as const,
  "Accent & Muted": ["accent", "accent-foreground", "muted", "muted-foreground"] as const,
  "Interactive": ["destructive", "border", "input", "ring"] as const,
};

