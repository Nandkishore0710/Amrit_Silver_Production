import { createFileRoute } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import { useState, useEffect } from "react";
import { DiyaIcon, KajuKatliIcon, LadooIcon, AnarIcon, SparklerIcon } from "@/components/DiwaliLayer";
import {
  COMPONENT_SECTIONS,
  type ThemeColors,
  type ThemePreset,
} from "@/lib/theme-store";
import {
  RotateCcw,
  Save,
  Check,
  Trash2,
  Plus,
  X,
  Eye,
  Sparkles,
  Layers,
  ArrowUpRight,
  ShoppingBag,
  Mail,
  Phone,
} from "lucide-react";

export const Route = createFileRoute("/amrit-vault-925-atelier-k7x9p2q/theme")({
  component: AdminTheme,
});

// Helper: Clean 6-digit hex string for <input type="color">
function toHexColor(colorStr: string): string {
  if (!colorStr) return "#6B1A3A";
  const trimmed = colorStr.trim();
  if (trimmed.startsWith("#")) {
    if (trimmed.length === 7) return trimmed;
    if (trimmed.length === 4) {
      return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
    }
  }
  if (typeof document !== "undefined") {
    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = trimmed;
        const comp = ctx.fillStyle;
        if (comp && comp.startsWith("#")) return comp;
      }
      const el = document.createElement("div");
      el.style.color = trimmed;
      document.body.appendChild(el);
      const computed = getComputedStyle(el).color;
      document.body.removeChild(el);
      const match = computed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (match) {
        const [, r, g, b] = match;
        return `#${Number(r).toString(16).padStart(2, "0")}${Number(g).toString(16).padStart(2, "0")}${Number(b).toString(16).padStart(2, "0")}`;
      }
    } catch {}
  }
  return "#6B1A3A";
}

function ComponentColorField({
  label,
  colorKey,
  value,
  onChange,
}: {
  label: string;
  colorKey: keyof ThemeColors;
  value: string;
  onChange: (val: string) => void;
}) {
  const [localText, setLocalText] = useState(value);
  const hexVal = toHexColor(value);

  // Keep localText strictly in sync whenever theme or preset changes
  useEffect(() => {
    setLocalText(value);
  }, [value]);

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const pickedHex = e.target.value;
    setLocalText(pickedHex);
    onChange(pickedHex);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setLocalText(text);
    if (text.startsWith("#") && (text.length === 7 || text.length === 4)) {
      onChange(text);
    } else if (text.startsWith("rgb") || text.startsWith("hsl")) {
      onChange(text);
    }
  };

  const handleBlur = () => {
    if (localText.trim() && localText !== value) {
      onChange(localText.trim());
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border/40 last:border-b-0">
      <div className="min-w-0 flex-1">
        <label className="block text-xs font-medium text-foreground truncate">
          {label}
        </label>
        <span className="text-[10px] text-muted-foreground font-mono">
          --{colorKey}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="relative flex items-center">
          <input
            type="color"
            value={hexVal}
            onChange={handlePick}
            className="w-9 h-9 rounded-md border border-border cursor-pointer bg-transparent p-0.5 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch]:border-none shadow-sm"
          />
        </div>
        <input
          type="text"
          value={localText}
          onChange={handleTextChange}
          onBlur={handleBlur}
          onKeyDown={(e) => e.key === "Enter" && handleBlur()}
          placeholder="#RRGGBB"
          className="w-28 px-2.5 py-1.5 rounded-md bg-background border border-border text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>
    </div>
  );
}

// ─── Component-Specific Live Preview ─────────────────────────────────────────
function SectionSpecificPreview({
  sectionId,
  theme,
}: {
  sectionId: string;
  theme: ThemeColors;
}) {
  switch (sectionId) {
    case "nav":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Navigation Bar</p>
          <div
            className="p-4 rounded-xl border flex items-center justify-between shadow-md transition-all"
            style={{
              backgroundColor: theme["nav-bg"],
              borderColor: theme["nav-border"],
              color: theme["nav-text"],
            }}
          >
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-xl tracking-tight" style={{ color: theme["nav-text"] }}>
                Amrit
              </span>
              <span className="script text-xl" style={{ color: theme["nav-hover"] || theme["accent"] }}>
                Silver
              </span>
            </div>
            <nav className="flex gap-5 text-xs uppercase tracking-widest font-sans">
              <span style={{ color: theme["nav-text"] }}>Collection</span>
              <span style={{ color: theme["nav-hover"] || theme["accent"] }}>Products</span>
              <span style={{ color: theme["nav-text"] }}>Craft</span>
            </nav>
            <span
              className="text-[11px] uppercase tracking-widest px-3 py-1 rounded border transition-colors"
              style={{
                color: theme["nav-text"],
                borderColor: theme["nav-text"],
              }}
            >
              WhatsApp
            </span>
          </div>
        </div>
      );

    case "hero":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Hero Section Banner</p>
          <div
            className="p-8 rounded-xl border shadow-md text-center space-y-4 transition-all"
            style={{
              backgroundColor: theme["hero-bg"],
            }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Est. — Handcrafted in India
            </p>
            <h4
              className="font-display text-4xl md:text-5xl leading-tight"
              style={{ color: theme["hero-heading"] }}
            >
              Heirloom{" "}
              <span
                className="script inline-block text-5xl ml-2"
                style={{ color: theme["hero-accent"] }}
              >
                in silver.
              </span>
            </h4>
            <p
              className="text-xs max-w-md mx-auto leading-relaxed"
              style={{ color: theme["hero-text"] }}
            >
              Amrit Silver crafts heirloom silver jewellery, phone covers, idols & antiques the old way — by hand, by fire, by memory.
            </p>
            <div>
              <span
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] border-b pb-1 font-medium"
                style={{
                  color: theme["hero-cta"],
                  borderColor: theme["hero-cta"],
                }}
              >
                See all designs <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      );

    case "marquee":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Marquee Ribbon</p>
          <div
            className="py-4 px-6 rounded-xl border flex items-center justify-center gap-6 font-display text-2xl tracking-widest uppercase overflow-hidden shadow-md"
            style={{
              backgroundColor: theme["marquee-bg"],
              color: theme["marquee-text"],
              borderColor: theme["border"],
            }}
          >
            <span>Handcrafted</span>
            <span style={{ color: theme["marquee-dot"] }}>•</span>
            <span>925 Silver</span>
            <span style={{ color: theme["marquee-dot"] }}>•</span>
            <span>Heirloom</span>
            <span style={{ color: theme["marquee-dot"] }}>•</span>
            <span>Made in India</span>
          </div>
        </div>
      );

    case "collections":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Best Sellers / Collections Card</p>
          <div
            className="p-6 rounded-xl border space-y-4 shadow-md transition-all"
            style={{
              backgroundColor: theme["collections-bg"],
              borderColor: theme["border"],
            }}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-2xl" style={{ color: theme["collections-heading"] }}>
                See our best sellers.
              </h4>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">01 / 04</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 items-center pt-2">
              <div
                className="aspect-[4/3] rounded-xl flex items-center justify-center shadow-inner text-xs font-mono"
                style={{
                  backgroundColor: theme["collection-card-bg"],
                  color: "#333",
                }}
              >
                Silver Phone Cover Preview
              </div>
              <div className="space-y-2">
                <h5 className="font-display text-xl" style={{ color: theme["collection-card-title"] }}>
                  Deity & Spiritual Covers
                </h5>
                <p className="text-xs leading-relaxed" style={{ color: theme["collection-card-text"] }}>
                  Hand-chased sacred motifs crafted in solid 925 sterling silver for iPhone & Galaxy.
                </p>
                <span
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest pt-2 font-medium"
                  style={{ color: theme["collection-link"] }}
                >
                  View pieces <ArrowUpRight size={13} />
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case "craft":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Craft & Story Section</p>
          <div
            className="p-6 rounded-xl border space-y-4 shadow-md transition-all"
            style={{
              backgroundColor: theme["craft-bg"],
              borderColor: theme["border"],
            }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">— The Atelier</p>
            <h4 className="font-display text-3xl leading-snug" style={{ color: theme["craft-heading"] }}>
              Struck by hand. Held for lifetimes.
            </h4>
            <p className="text-xs leading-relaxed max-w-lg" style={{ color: theme["craft-text"] }}>
              In our workshop, sterling silver is drawn, hammered and chased by fourth-generation silversmiths.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border/40">
              <div>
                <div className="font-display text-3xl font-semibold" style={{ color: theme["craft-stat"] }}>
                  04
                </div>
                <div className="text-[10px] uppercase text-muted-foreground">Generations</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold" style={{ color: theme["craft-stat"] }}>
                  925
                </div>
                <div className="text-[10px] uppercase text-muted-foreground">Sterling Silver</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold" style={{ color: theme["craft-stat"] }}>
                  100%
                </div>
                <div className="text-[10px] uppercase text-muted-foreground">Handmade</div>
              </div>
            </div>
          </div>
        </div>
      );

    case "ethos":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Ethos & Watermark Section</p>
          <div
            className="p-8 rounded-xl border text-center space-y-4 shadow-md transition-all overflow-hidden"
            style={{
              backgroundColor: theme["ethos-bg"],
              borderColor: theme["border"],
            }}
          >
            <div
              className="font-display text-5xl uppercase tracking-widest font-bold select-none"
              style={{ color: theme["ethos-watermark"] }}
            >
              HEIRLOOM · AMRIT
            </div>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Behind every piece is our commitment to authenticity, weight, and artisan heritage.
            </p>
          </div>
        </div>
      );

    case "testimonials":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Customer Reviews / Testimonials</p>
          <div
            className="p-6 rounded-xl border space-y-3 shadow-md transition-all"
            style={{
              backgroundColor: theme["testimonials-bg"],
              borderColor: theme["border"],
            }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              — Kept & carried
            </p>
            <blockquote
              className="font-display text-2xl leading-snug italic"
              style={{ color: theme["testimonial-quote"] }}
            >
              "The silver cover Amrit made for my phone is incredible. It feels so premium and the details are unmatched."
            </blockquote>
            <p
              className="text-xs uppercase tracking-widest font-mono"
              style={{ color: theme["testimonial-author"] }}
            >
              — Ananya R., Jaipur
            </p>
          </div>
        </div>
      );

    case "footer":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Footer & Enquiries</p>
          <div
            className="p-6 rounded-xl border space-y-5 shadow-md transition-all"
            style={{
              backgroundColor: theme["footer-bg"],
              borderColor: theme["border"],
            }}
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">— Enquire</p>
              <h4 className="font-display text-3xl leading-snug" style={{ color: theme["footer-heading"] }}>
                Begin a{" "}
                <span className="script text-4xl ml-1" style={{ color: theme["footer-accent"] }}>
                  private commission.
                </span>
              </h4>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5" style={{ color: theme["footer-link"] }}>
                <Mail size={14} /> hello@amritsilver.in
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: theme["footer-link"] }}>
                <Phone size={14} /> +91 78774 95326
              </span>
            </div>
            <div
              className="pt-3 border-t text-[11px] uppercase tracking-widest"
              style={{
                borderColor: theme["border"],
                color: theme["footer-copy"],
              }}
            >
              © {new Date().getFullYear()} Amrit Silver — Handcrafted in India
            </div>
          </div>
        </div>
      );

    case "catalog":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Products Catalog & Filter Bar</p>
          <div
            className="p-6 rounded-xl border space-y-5 shadow-md transition-all"
            style={{
              backgroundColor: theme["catalog-bg"],
              borderColor: theme["border"],
            }}
          >
            {/* Filter Tabs Preview */}
            <div className="flex gap-4 border-b pb-2 text-xs uppercase tracking-widest font-sans" style={{ borderColor: theme["border"] }}>
              <span
                className="border-b-2 pb-1 font-semibold"
                style={{
                  color: theme["catalog-filter-active"],
                  borderColor: theme["catalog-filter-active"],
                }}
              >
                All
              </span>
              <span style={{ color: theme["catalog-filter-inactive"] }}>Deities</span>
              <span style={{ color: theme["catalog-filter-inactive"] }}>Spirit Animals</span>
              <span style={{ color: theme["catalog-filter-inactive"] }}>Monograms</span>
            </div>

            {/* Product Card Preview */}
            <div className="grid grid-cols-2 gap-4">
              <div
                className="p-3.5 rounded-xl border space-y-2"
                style={{
                  backgroundColor: theme["card"],
                  borderColor: theme["border"],
                }}
              >
                <div
                  className="aspect-[4/3] rounded-lg flex items-center justify-center text-xs font-mono"
                  style={{
                    backgroundColor: theme["catalog-card-bg"],
                    color: "#333",
                  }}
                >
                  Cover Image
                </div>
                <h5 className="font-display text-base truncate" style={{ color: theme["catalog-title"] }}>
                  Mahadev Trishul
                </h5>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[11px] line-through text-muted-foreground/60 font-sans">
                    ₹7,999
                  </span>
                  <p className="text-xs font-semibold" style={{ color: theme["catalog-price"] }}>
                    ₹5,999
                  </p>
                </div>
              </div>

              <div
                className="p-4 rounded-xl border flex flex-col justify-between"
                style={{
                  backgroundColor: theme["catalog-cta-bg"],
                  borderColor: theme["border"],
                }}
              >
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Bespoke</p>
                <p className="font-display text-lg leading-snug" style={{ color: theme["foreground"] }}>
                  Want a custom motif?
                </p>
                <span
                  className="text-xs uppercase tracking-widest font-medium"
                  style={{ color: theme["accent"] }}
                >
                  Commission Now →
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case "detail":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Product Details Page Elements</p>
          <div
            className="p-6 rounded-xl border space-y-4 shadow-md transition-all"
            style={{
              backgroundColor: theme["detail-bg"],
              borderColor: theme["border"],
            }}
          >
            <h4 className="font-display text-3xl" style={{ color: theme["detail-title"] }}>
              Eagle in Flight — 925 Silver
            </h4>
            <div className="font-display text-2xl font-semibold" style={{ color: theme["detail-price"] }}>
              ₹5,999
            </div>
            <div className="space-y-1.5 max-w-xs">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Device Model</span>
              <div
                className="px-3 py-2 rounded border text-xs"
                style={{
                  backgroundColor: theme["detail-selector-bg"],
                  color: theme["detail-selector-text"],
                  borderColor: theme["border"],
                }}
              >
                iPhone 16 Pro Max
              </div>
            </div>
            <button
              className="w-full max-w-xs py-3 px-4 rounded text-xs uppercase tracking-widest font-medium shadow-sm transition-opacity"
              style={{
                backgroundColor: theme["detail-btn-bg"],
                color: theme["detail-btn-text"],
              }}
            >
              Add to Commission
            </button>
          </div>
        </div>
      );

    case "cart":
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Cart Page Elements</p>
          <div
            className="p-6 rounded-xl border space-y-4 shadow-md transition-all"
            style={{
              backgroundColor: theme["cart-bg"],
              borderColor: theme["border"],
            }}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-2xl" style={{ color: theme["foreground"] }}>
                Your Cart
              </h4>
              <span className="text-xs text-muted-foreground">1 piece</span>
            </div>
            <div
              className="p-3.5 rounded-lg border flex items-center justify-between"
              style={{
                backgroundColor: theme["cart-card-bg"],
                borderColor: theme["border"],
              }}
            >
              <div>
                <p className="text-xs font-medium" style={{ color: theme["foreground"] }}>
                  Mahadev Trishul — iPhone 16 Pro Max
                </p>
                <p className="text-xs" style={{ color: theme["accent"] }}>₹5,999</p>
              </div>
              <span className="text-xs text-muted-foreground">Qty: 1</span>
            </div>
            <button
              className="w-full py-3 rounded text-xs uppercase tracking-widest font-medium shadow-sm"
              style={{
                backgroundColor: theme["cart-checkout-bg"],
                color: theme["cart-checkout-text"],
              }}
            >
              Commission Now
            </button>
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">Showing: Global Palette & Surfaces</p>
          <div
            className="p-6 rounded-xl border space-y-4 shadow-md"
            style={{
              backgroundColor: theme["background"],
              color: theme["foreground"],
              borderColor: theme["border"],
            }}
          >
            <h4 className="font-display text-2xl">Global Surfaces</h4>
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded border" style={{ backgroundColor: theme["card"], borderColor: theme["border"] }}>
                Card Surface
              </div>
              <div className="p-3 rounded border" style={{ backgroundColor: theme["accent"], color: theme["accent-foreground"] }}>
                Accent Color
              </div>
              <div className="p-3 rounded border" style={{ backgroundColor: theme["secondary"], color: theme["secondary-foreground"] }}>
                Secondary Surface
              </div>
            </div>
          </div>
        </div>
      );
  }
}

function AdminTheme() {
  const {
    currentTheme,
    setColor,
    applyPreset,
    resetToDefault,
    premadeThemes,
    customThemes,
    saveCurrentAsCustom,
    deleteCustomTheme,
    diwaliActive,
    toggleDiwali,
  } = useAdmin();

  const [activeSectionId, setActiveSectionId] = useState<string>("nav");
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [themeName, setThemeName] = useState("");
  const [themeDesc, setThemeDesc] = useState("");

  const currentSection =
    COMPONENT_SECTIONS.find((s) => s.id === activeSectionId) ||
    COMPONENT_SECTIONS[0];

  const handleSaveCustom = () => {
    if (!themeName.trim()) return;
    saveCurrentAsCustom(themeName, themeDesc);
    setSaveModalOpen(false);
    setThemeName("");
    setThemeDesc("");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl text-foreground">
            Theme & Component Customizer
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Pick custom colors for each component. The preview updates specifically for the chosen section.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={resetToDefault}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs border border-border/70 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
          >
            <RotateCcw size={14} />
            Restore Default
          </button>
          <button
            onClick={() => setSaveModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs bg-accent text-accent-foreground font-medium uppercase tracking-wider hover:bg-accent/90 transition-colors shadow-sm"
          >
            <Save size={14} />
            Save as Theme
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        {/* ─── Main Component Customizer ─────────────────────────────────── */}
        <div className="space-y-6">
          {/* Section Selector Pills */}
          <div className="flex flex-wrap gap-1.5 p-1.5 bg-card/70 rounded-xl border border-border/60">
            {COMPONENT_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveSectionId(sec.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans transition-all ${
                  activeSectionId === sec.id
                    ? "bg-accent text-accent-foreground font-medium shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                }`}
              >
                {sec.name}
              </button>
            ))}
          </div>

          {/* Active Component Color Card */}
          <div className="bg-card rounded-2xl border border-border/70 p-6 space-y-4 shadow-sm">
            <div className="border-b border-border/60 pb-3">
              <h3 className="font-display text-2xl text-foreground">
                {currentSection.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {currentSection.description}
              </p>
            </div>

            <div className="divide-y divide-border/30">
              {currentSection.fields.map((field) => (
                <ComponentColorField
                  key={field.key}
                  label={field.label}
                  colorKey={field.key as keyof ThemeColors}
                  value={
                    currentTheme[field.key as keyof ThemeColors] ||
                    "#6B1A3A"
                  }
                  onChange={(val) =>
                    setColor(field.key as keyof ThemeColors, val)
                  }
                />
              ))}
            </div>
          </div>

          {/* Section-Specific Live Preview */}
          <div className="bg-card rounded-2xl border border-border/70 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-accent" />
              <h3 className="font-display text-xl text-foreground">
                Section Live Preview
              </h3>
            </div>

            <SectionSpecificPreview
              sectionId={activeSectionId}
              theme={currentTheme}
            />
          </div>
        </div>

        {/* ─── Sidebar: Festive & Presets & Custom Themes ───────────────────────────── */}
        <div className="space-y-6">
          {/* Festive Diwali Season Mode Card */}
          <div className="relative overflow-hidden rounded-2xl border border-[#FFB800]/50 p-5 space-y-4 shadow-lg bg-gradient-to-br from-[#4A0A1C] via-[#330713] to-[#1F040B] text-[#FFFBF2]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <DiyaIcon className="w-6 h-6" />
                <div>
                  <h3 className="font-display text-lg text-[#FFD700] font-semibold leading-tight">
                    Diwali Festive Mode
                  </h3>
                  <span className="text-[10px] text-[#FFB800]/80 uppercase tracking-widest font-mono">
                    Seasonal Layer · {diwaliActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={diwaliActive}
                  onChange={(e) => toggleDiwali(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#FFD700] after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF9800]"></div>
              </label>
            </div>

            {/* Elements Showcase: Deepaks, Sweets, and Crackers */}
            <div className="flex items-center justify-around py-2.5 px-3 rounded-xl bg-black/30 border border-[#FFB800]/25">
              <div className="flex flex-col items-center gap-1" title="Deepaks / Diyas">
                <DiyaIcon className="w-5 h-5" />
                <span className="text-[9px] text-[#FFD700] font-mono">Deepak</span>
              </div>
              <div className="flex flex-col items-center gap-1" title="Kaju Katli with Silver Vark">
                <KajuKatliIcon className="w-5 h-5" />
                <span className="text-[9px] text-[#FFD700] font-mono">Kaju Katli</span>
              </div>
              <div className="flex flex-col items-center gap-1" title="Motichoor Ladoo">
                <LadooIcon className="w-5 h-5" />
                <span className="text-[9px] text-[#FFD700] font-mono">Ladoo</span>
              </div>
              <div className="flex flex-col items-center gap-1" title="Anar Fountain">
                <AnarIcon className="w-5 h-5" />
                <span className="text-[9px] text-[#FFD700] font-mono">Anar</span>
              </div>
              <div className="flex flex-col items-center gap-1" title="Phuljhadi Sparkler">
                <SparklerIcon className="w-5 h-5" />
                <span className="text-[9px] text-[#FFD700] font-mono">Sparkler</span>
              </div>
            </div>

            <p className="text-xs text-[#FFFBF2]/80 leading-relaxed">
              Adds deepaks (oil lamps), traditional sweets (Kaju Katli in chandi vark & Motichoor Ladoo), celebratory firecrackers (Anar & Sparklers), and floating night embers across the whole site.
            </p>

            <button
              onClick={() => {
                toggleDiwali(true);
                const diwaliPreset = premadeThemes.find((t) => t.id === "diwali-festive");
                if (diwaliPreset) applyPreset(diwaliPreset);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-medium uppercase tracking-wider bg-gradient-to-r from-[#FFB800] to-[#FF8C00] text-[#330713] hover:from-[#FFD700] hover:to-[#FFA500] transition-all shadow-md active:scale-[0.98]"
            >
              <DiyaIcon className="w-4 h-4" />
              Apply Diwali Theme + Layer
            </button>
          </div>

          {/* Premade Presets */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-accent" />
              <h3 className="font-display text-xl text-foreground">
                Premade Themes
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Click any theme to transform every component together:
            </p>

            <div className="space-y-2.5">
              {premadeThemes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => applyPreset(theme)}
                  className="w-full text-left rounded-xl border border-border/60 p-3 hover:border-accent/60 transition-all hover:shadow-md group bg-background/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-1.5 shrink-0">
                      <div
                        className="w-5 h-5 rounded-full border-2 border-card shadow-sm"
                        style={{ backgroundColor: theme.colors.background }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border-2 border-card shadow-sm"
                        style={{ backgroundColor: theme.colors.accent }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border-2 border-card shadow-sm"
                        style={{ backgroundColor: theme.colors.foreground }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground font-medium truncate">
                        {theme.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {theme.description}
                      </p>
                    </div>
                    {theme.isDefault && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-accent/20 text-accent font-mono shrink-0">
                        DEFAULT
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Saved Themes */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers size={18} className="text-accent" />
                <h3 className="font-display text-xl text-foreground">
                  Saved Themes
                </h3>
              </div>
              <button
                onClick={() => setSaveModalOpen(true)}
                className="p-1 rounded text-muted-foreground hover:text-foreground"
                title="Save current as new theme"
              >
                <Plus size={16} />
              </button>
            </div>

            {customThemes.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">
                No custom themes saved yet. Adjust any colors and click "Save as Theme".
              </p>
            ) : (
              <div className="space-y-2">
                {customThemes.map((theme) => (
                  <div
                    key={theme.id}
                    className="flex items-center gap-2 rounded-xl border border-border/60 p-3 bg-background/50"
                  >
                    <button
                      onClick={() => applyPreset(theme)}
                      className="flex-1 text-left min-w-0"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex -space-x-1.5 shrink-0">
                          <div
                            className="w-4 h-4 rounded-full border-2 border-card"
                            style={{ backgroundColor: theme.colors.background }}
                          />
                          <div
                            className="w-4 h-4 rounded-full border-2 border-card"
                            style={{ backgroundColor: theme.colors.accent }}
                          />
                        </div>
                        <p className="text-xs text-foreground font-medium truncate">
                          {theme.name}
                        </p>
                      </div>
                    </button>
                    <button
                      onClick={() => deleteCustomTheme(theme.id)}
                      className="p-1 text-muted-foreground hover:text-destructive"
                      title="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick One-Click Restore */}
          <button
            onClick={resetToDefault}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-border/70 text-xs text-muted-foreground hover:text-foreground hover:border-accent transition-all"
          >
            <RotateCcw size={14} />
            One-Click Restore Default Theme
          </button>
        </div>
      </div>

      {/* ─── Save Theme Modal ─────────────────────────────────────────── */}
      {saveModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setSaveModalOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-2xl border border-border/70 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-foreground">
                Save Current Theme
              </h3>
              <button
                onClick={() => setSaveModalOpen(false)}
                className="p-1 rounded text-muted-foreground hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                  Theme Name
                </label>
                <input
                  type="text"
                  value={themeName}
                  onChange={(e) => setThemeName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="e.g. Royal Emerald & Gold"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                  Description
                </label>
                <input
                  type="text"
                  value={themeDesc}
                  onChange={(e) => setThemeDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Brief note..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSaveModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs border border-border text-muted-foreground hover:text-foreground"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCustom}
                disabled={!themeName.trim()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs bg-accent text-accent-foreground font-medium uppercase tracking-wider hover:bg-accent/90 disabled:opacity-50"
              >
                <Check size={14} />
                Save Preset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
