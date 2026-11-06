import { createFileRoute } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import { useState } from "react";
import {
  COLOR_GROUPS,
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
} from "lucide-react";

export const Route = createFileRoute("/admin/theme")({
  component: AdminTheme,
});

// Helper: Convert oklch string to a rough hex for the color picker
function oklchToHex(oklch: string): string {
  // This is a simple approximation — we show the picker and let users
  // enter oklch values directly in the text field for precision
  try {
    const el = document.createElement("div");
    el.style.color = oklch;
    document.body.appendChild(el);
    const computed = getComputedStyle(el).color;
    document.body.removeChild(el);

    const match = computed.match(
      /rgba?\((\d+),\s*(\d+),\s*(\d+)/
    );
    if (match) {
      const [, r, g, b] = match;
      return `#${Number(r).toString(16).padStart(2, "0")}${Number(g).toString(16).padStart(2, "0")}${Number(b).toString(16).padStart(2, "0")}`;
    }
  } catch {}
  return "#6B1A3A";
}

// Helper: Hex to oklch approximation
function hexToOklch(hex: string): string {
  try {
    const el = document.createElement("div");
    el.style.color = hex;
    document.body.appendChild(el);
    const computed = getComputedStyle(el).color;
    document.body.removeChild(el);

    const match = computed.match(
      /rgba?\((\d+),\s*(\d+),\s*(\d+)/
    );
    if (match) {
      const [, rs, gs, bs] = match;
      const r = Number(rs) / 255;
      const g = Number(gs) / 255;
      const b = Number(bs) / 255;

      // sRGB to linear
      const toLinear = (c: number) =>
        c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      const lr = toLinear(r);
      const lg = toLinear(g);
      const lb = toLinear(b);

      // Linear RGB to OKLab
      const l_ = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
      const m_ = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
      const s_ = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

      const l = Math.cbrt(l_);
      const m = Math.cbrt(m_);
      const s = Math.cbrt(s_);

      const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
      const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
      const bVal = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

      const C = Math.sqrt(a * a + bVal * bVal);
      let H = (Math.atan2(bVal, a) * 180) / Math.PI;
      if (H < 0) H += 360;

      return `oklch(${L.toFixed(2)} ${C.toFixed(3)} ${H.toFixed(0)})`;
    }
  } catch {}
  return hex;
}

function ColorEditor({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [localValue, setLocalValue] = useState(value);
  const hexColor = oklchToHex(value);

  const handleColorPick = (hex: string) => {
    const oklch = hexToOklch(hex);
    setLocalValue(oklch);
    onChange(oklch);
  };

  const handleTextChange = (text: string) => {
    setLocalValue(text);
  };

  const handleTextBlur = () => {
    if (localValue !== value) {
      onChange(localValue);
    }
  };

  return (
    <div className="flex items-center gap-3 py-2">
      <div className="relative">
        <input
          type="color"
          value={hexColor}
          onChange={(e) => handleColorPick(e.target.value)}
          className="w-10 h-10 rounded-md border border-border/60 cursor-pointer bg-transparent [&::-webkit-color-swatch]:rounded-sm [&::-webkit-color-swatch-wrapper]:p-1"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground mb-1">{label}</p>
        <input
          type="text"
          value={localValue}
          onChange={(e) => handleTextChange(e.target.value)}
          onBlur={handleTextBlur}
          onKeyDown={(e) => e.key === "Enter" && handleTextBlur()}
          className="w-full px-2 py-1 rounded bg-background border border-border/60 text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ring"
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

  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [themeName, setThemeName] = useState("");
  const [themeDesc, setThemeDesc] = useState("");
  const [activeGroup, setActiveGroup] = useState<string>(
    Object.keys(COLOR_GROUPS)[0]
  );
  const [previewPreset, setPreviewPreset] = useState<string | null>(null);

  const handleSaveCustom = () => {
    if (!themeName.trim()) return;
    saveCurrentAsCustom(themeName, themeDesc);
    setSaveModalOpen(false);
    setThemeName("");
    setThemeDesc("");
  };

  const allThemes = [...premadeThemes, ...customThemes];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-foreground">Theme Editor</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Customize every color in the UI. Changes apply live.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetToDefault}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
          >
            <RotateCcw size={16} />
            Restore Default
          </button>
          <button
            onClick={() => setSaveModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            <Save size={16} />
            Save as Theme
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        {/* ─── Color Editor ───────────────────────────────────────── */}
        <div className="space-y-6">
          {/* Group tabs */}
          <div className="flex flex-wrap gap-2">
            {Object.keys(COLOR_GROUPS).map((group) => (
              <button
                key={group}
                onClick={() => setActiveGroup(group)}
                className={`px-3 py-1.5 rounded-md text-xs transition-colors ${
                  activeGroup === group
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          {/* Color editors for active group */}
          <div className="bg-card rounded-lg border border-border/60 p-5">
            <h3 className="font-display text-lg text-foreground mb-4">
              {activeGroup}
            </h3>
            <div className="space-y-1 divide-y divide-border/40">
              {(
                COLOR_GROUPS[
                  activeGroup as keyof typeof COLOR_GROUPS
                ] as readonly string[]
              ).map((key) => (
                <ColorEditor
                  key={key}
                  label={key}
                  value={currentTheme[key as keyof ThemeColors]}
                  onChange={(v) => setColor(key as keyof ThemeColors, v)}
                />
              ))}
            </div>
          </div>

          {/* Live preview */}
          <div className="bg-card rounded-lg border border-border/60 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-accent" />
              <h3 className="font-display text-lg text-foreground">
                Live Preview
              </h3>
            </div>
            <div
              className="rounded-lg border border-border/60 p-6 space-y-4"
              style={{ background: currentTheme.background }}
            >
              <h4
                className="font-display text-2xl"
                style={{ color: currentTheme.foreground }}
              >
                Amrit Silver
              </h4>
              <p
                className="text-sm"
                style={{ color: currentTheme["muted-foreground"] }}
              >
                This is how your website text will look with the current theme.
              </p>
              <div className="flex gap-3">
                <button
                  className="px-4 py-2 rounded-md text-sm"
                  style={{
                    background: currentTheme.primary,
                    color: currentTheme["primary-foreground"],
                  }}
                >
                  Primary Button
                </button>
                <button
                  className="px-4 py-2 rounded-md text-sm"
                  style={{
                    background: currentTheme.accent,
                    color: currentTheme["accent-foreground"],
                  }}
                >
                  Accent Button
                </button>
                <button
                  className="px-4 py-2 rounded-md text-sm border"
                  style={{
                    background: currentTheme.secondary,
                    color: currentTheme["secondary-foreground"],
                    borderColor: currentTheme.border,
                  }}
                >
                  Secondary
                </button>
              </div>
              <div
                className="rounded-md p-4 border"
                style={{
                  background: currentTheme.card,
                  borderColor: currentTheme.border,
                }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: currentTheme["card-foreground"] }}
                >
                  Card Component Preview
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: currentTheme["muted-foreground"] }}
                >
                  This shows how cards will look with current colors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Theme Presets Sidebar ──────────────────────────────── */}
        <div className="space-y-6">
          {/* Premade themes */}
          <div className="bg-card rounded-lg border border-border/60 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-accent" />
              <h3 className="font-display text-lg text-foreground">
                Premade Themes
              </h3>
            </div>
            <div className="space-y-2">
              {premadeThemes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => applyPreset(theme)}
                  onMouseEnter={() => setPreviewPreset(theme.id)}
                  onMouseLeave={() => setPreviewPreset(null)}
                  className="w-full text-left rounded-md border border-border/60 p-3 hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    {/* Color dots */}
                    <div className="flex -space-x-1">
                      <div
                        className="w-5 h-5 rounded-full border-2 border-card"
                        style={{ backgroundColor: theme.colors.background }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border-2 border-card"
                        style={{ backgroundColor: theme.colors.foreground }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border-2 border-card"
                        style={{ backgroundColor: theme.colors.accent }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground font-medium truncate">
                        {theme.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {theme.description}
                      </p>
                    </div>
                    {theme.isDefault && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/20 text-accent shrink-0">
                        DEFAULT
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom themes */}
          <div className="bg-card rounded-lg border border-border/60 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg text-foreground">
                Your Themes
              </h3>
              <button
                onClick={() => setSaveModalOpen(true)}
                className="p-1.5 rounded hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors"
                title="Save current as new theme"
              >
                <Plus size={16} />
              </button>
            </div>
            {customThemes.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">
                No custom themes yet. Click "Save as Theme" to create one.
              </p>
            ) : (
              <div className="space-y-2">
                {customThemes.map((theme) => (
                  <div
                    key={theme.id}
                    className="flex items-center gap-2 rounded-md border border-border/60 p-3"
                  >
                    <button
                      onClick={() => applyPreset(theme)}
                      className="flex-1 text-left min-w-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-1">
                          <div
                            className="w-4 h-4 rounded-full border-2 border-card"
                            style={{
                              backgroundColor: theme.colors.background,
                            }}
                          />
                          <div
                            className="w-4 h-4 rounded-full border-2 border-card"
                            style={{
                              backgroundColor: theme.colors.accent,
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm text-foreground truncate">
                            {theme.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {theme.description}
                          </p>
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => deleteCustomTheme(theme.id)}
                      className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick restore */}
          <button
            onClick={resetToDefault}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-border/60 text-sm text-muted-foreground hover:text-foreground hover:border-accent/40 transition-colors"
          >
            <RotateCcw size={16} />
            One-Click Restore to Production Theme
          </button>
        </div>
      </div>

      {/* ─── Save Theme Modal ─────────────────────────────────────────── */}
      {saveModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setSaveModalOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-lg border border-border/60 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl text-foreground">
                Save Current Theme
              </h3>
              <button
                onClick={() => setSaveModalOpen(false)}
                className="p-1 rounded hover:bg-secondary/50 text-muted-foreground"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Theme Name
                </label>
                <input
                  type="text"
                  value={themeName}
                  onChange={(e) => setThemeName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="e.g. My Dark Blue Theme"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Description (optional)
                </label>
                <input
                  type="text"
                  value={themeDesc}
                  onChange={(e) => setThemeDesc(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="Short description..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSaveModalOpen(false)}
                className="px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCustom}
                disabled={!themeName.trim()}
                className="flex items-center gap-2 px-5 py-2 rounded-md text-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors disabled:opacity-50"
              >
                <Check size={16} />
                Save Theme
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

