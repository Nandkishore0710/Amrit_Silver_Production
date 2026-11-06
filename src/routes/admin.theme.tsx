import { createFileRoute } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import { useState } from "react";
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
  Palette,
} from "lucide-react";

export const Route = createFileRoute("/admin/theme")({
  component: AdminTheme,
});

// Helper: Ensure we always have a clean 6-digit hex string for <input type="color">
function toHexColor(colorStr: string): string {
  if (!colorStr) return "#6B1A3A";
  const trimmed = colorStr.trim();
  if (trimmed.startsWith("#")) {
    if (trimmed.length === 7) return trimmed;
    if (trimmed.length === 4) {
      return `#${trimmed[1]}${trimmed[1]}${trimmed[2]}${trimmed[2]}${trimmed[3]}${trimmed[3]}`;
    }
  }
  // Fallback to DOM computation if rgb or named color
  if (typeof document !== "undefined") {
    try {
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
            Pick custom colors for every component separately. Changes take effect in real time.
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
                    DEFAULT_THEME[field.key as keyof ThemeColors] ||
                    "#6B1A3A"
                  }
                  onChange={(val) =>
                    setColor(field.key as keyof ThemeColors, val)
                  }
                />
              ))}
            </div>
          </div>

          {/* Live Component Preview */}
          <div className="bg-card rounded-2xl border border-border/70 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-accent" />
              <h3 className="font-display text-xl text-foreground">
                Live Storefront Preview
              </h3>
            </div>

            <div
              className="rounded-xl border border-border/80 overflow-hidden shadow-lg p-6 space-y-6 transition-all"
              style={{
                backgroundColor: currentTheme["background"] || currentTheme["hero-bg"],
                color: currentTheme["foreground"],
              }}
            >
              {/* Preview Navbar */}
              <div
                className="p-3 rounded-lg border flex items-center justify-between"
                style={{
                  backgroundColor: currentTheme["nav-bg"] || "transparent",
                  borderColor: currentTheme["nav-border"] || "rgba(255,255,255,0.1)",
                  color: currentTheme["nav-text"],
                }}
              >
                <span className="font-display text-lg tracking-wider font-semibold">
                  Amrit Silver
                </span>
                <div className="flex gap-4 text-xs">
                  <span style={{ color: currentTheme["nav-text"] }}>Home</span>
                  <span style={{ color: currentTheme["nav-hover"] || currentTheme["accent"] }}>
                    Covers
                  </span>
                  <span style={{ color: currentTheme["nav-text"] }}>Cart</span>
                </div>
              </div>

              {/* Preview Hero */}
              <div
                className="p-6 rounded-lg text-center space-y-3"
                style={{
                  backgroundColor: currentTheme["hero-bg"],
                }}
              >
                <h4
                  className="font-display text-3xl md:text-4xl"
                  style={{ color: currentTheme["hero-heading"] || currentTheme["foreground"] }}
                >
                  Heirloom{" "}
                  <span
                    className="script inline-block text-4xl"
                    style={{ color: currentTheme["hero-accent"] || currentTheme["accent"] }}
                  >
                    in silver.
                  </span>
                </h4>
                <p
                  className="text-xs max-w-sm mx-auto"
                  style={{ color: currentTheme["hero-text"] || currentTheme["muted-foreground"] }}
                >
                  Handcrafted silver jewellery, idols and phone covers shaped by Indian silversmiths.
                </p>
                <button
                  className="px-4 py-2 rounded-md text-xs font-medium uppercase tracking-wider shadow-sm"
                  style={{
                    backgroundColor: currentTheme["accent"],
                    color: currentTheme["accent-foreground"],
                  }}
                >
                  See all designs
                </button>
              </div>

              {/* Preview Marquee Ribbon */}
              <div
                className="py-3 px-4 rounded-lg flex items-center justify-center gap-4 text-xs font-display tracking-widest uppercase overflow-hidden"
                style={{
                  backgroundColor: currentTheme["marquee-bg"],
                  color: currentTheme["marquee-text"],
                }}
              >
                <span>Handcrafted</span>
                <span style={{ color: currentTheme["marquee-dot"] || currentTheme["accent"] }}>•</span>
                <span>925 Silver</span>
                <span style={{ color: currentTheme["marquee-dot"] || currentTheme["accent"] }}>•</span>
                <span>Heirloom</span>
              </div>

              {/* Preview Product Card */}
              <div className="grid grid-cols-2 gap-4">
                <div
                  className="p-4 rounded-xl border space-y-2"
                  style={{
                    backgroundColor: currentTheme["card"],
                    borderColor: currentTheme["border"],
                  }}
                >
                  <div
                    className="h-24 rounded-lg flex items-center justify-center text-xs font-mono"
                    style={{
                      backgroundColor: currentTheme["catalog-card-bg"] || "#FFFFFF",
                      color: "#333",
                    }}
                  >
                    Product Image
                  </div>
                  <h5
                    className="font-display text-base"
                    style={{ color: currentTheme["catalog-title"] || currentTheme["foreground"] }}
                  >
                    Mahadev Trishul
                  </h5>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: currentTheme["catalog-price"] || currentTheme["accent"] }}
                  >
                    ₹5,999
                  </p>
                </div>

                <div
                  className="p-4 rounded-xl border space-y-2"
                  style={{
                    backgroundColor: currentTheme["testimonials-bg"],
                    borderColor: currentTheme["border"],
                  }}
                >
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Testimonials
                  </p>
                  <p
                    className="text-xs italic"
                    style={{ color: currentTheme["testimonial-quote"] || currentTheme["foreground"] }}
                  >
                    "The silver cover Amrit made for my phone is incredible."
                  </p>
                  <p
                    className="text-[10px] uppercase"
                    style={{ color: currentTheme["testimonial-author"] || currentTheme["muted-foreground"] }}
                  >
                    — Ananya R., Jaipur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Sidebar: Presets & Custom Themes ───────────────────────────── */}
        <div className="space-y-6">
          {/* Premade Presets */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-accent" />
              <h3 className="font-display text-xl text-foreground">
                Premade Themes
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              Click any theme to style every component simultaneously:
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
