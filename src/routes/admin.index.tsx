import { createFileRoute, Link } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import { Package, Palette, TrendingUp, Layers, ShieldCheck, KeyRound, ExternalLink, Sparkles } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const { products, categories, premadeThemes, customThemes } = useAdmin();

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "text-gold",
    },
    {
      label: "Categories",
      value: categories.length,
      icon: Layers,
      color: "text-silver",
    },
    {
      label: "Premade Themes",
      value: premadeThemes.length,
      icon: Palette,
      color: "text-gold-soft",
    },
    {
      label: "Custom Themes",
      value: customThemes.length,
      icon: TrendingUp,
      color: "text-ivory",
    },
  ];

  const categoryCounts = categories.map((cat) => ({
    name: cat,
    count: products.filter((p) => p.category === cat).length,
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl md:text-4xl text-foreground">
            Dashboard
          </h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Manage your Amrit Silver store, catalog, and aesthetics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs bg-emerald-950/40 border border-emerald-800/40 text-emerald-400">
            <ShieldCheck size={14} />
            Secure Vercel-Ready Session
          </span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-lg border border-border/60 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </span>
              <stat.icon size={18} className={stat.color} />
            </div>
            <p className="font-display text-3xl text-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/admin/products"
          className="group bg-card rounded-lg border border-border/60 p-6 hover:border-accent/40 transition-colors"
        >
          <div className="flex items-center gap-3 mb-3">
            <Package size={22} className="text-accent" />
            <h3 className="font-display text-xl text-foreground">
              Manage Products
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Add, edit, or remove products. Currently {products.length} products
            across {categories.length} categories.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {categoryCounts.map((c) => (
              <span
                key={c.name}
                className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground"
              >
                {c.name} ({c.count})
              </span>
            ))}
          </div>
        </Link>

        <Link
          to="/admin/theme"
          className="group bg-card rounded-lg border border-border/60 p-6 hover:border-accent/40 transition-colors"
        >
          <div className="flex items-center gap-3 mb-3">
            <Palette size={22} className="text-accent" />
            <h3 className="font-display text-xl text-foreground">
              Customize Theme
            </h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Change colors for every element, apply premade themes, or create
            your own. One-click restore to default anytime.
          </p>
          <div className="mt-4 flex gap-2">
            {premadeThemes.slice(0, 4).map((t) => (
              <div
                key={t.id}
                className="w-6 h-6 rounded-full border border-border/60"
                style={{ backgroundColor: t.colors.background }}
                title={t.name}
              />
            ))}
            {premadeThemes.length > 4 && (
              <span className="text-xs text-muted-foreground self-center">
                +{premadeThemes.length - 4} more
              </span>
            )}
          </div>
        </Link>
      </div>

      {/* Security & Access Info Card */}
      <div className="bg-card/70 rounded-xl border border-border/60 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <KeyRound size={20} className="text-accent" />
          <h3 className="font-display text-lg text-foreground">
            Atelier Security & Hidden Access
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4 text-xs text-muted-foreground leading-relaxed">
          <div className="space-y-2 p-4 rounded-lg bg-background/50 border border-border/40">
            <p className="font-medium text-foreground">🗝️ Secret Access Points</p>
            <p>
              • <strong>Hidden Link:</strong> Click the copyright <span className="text-foreground">©</span> symbol in the footer of your website.
            </p>
            <p>
              • <strong>Keyboard Shortcut:</strong> Press <kbd className="px-1.5 py-0.5 rounded bg-card border border-border text-foreground font-mono">Ctrl + Shift + A</kbd> (or <kbd className="px-1.5 py-0.5 rounded bg-card border border-border text-foreground font-mono">Cmd + Shift + A</kbd> on Mac) from any page.
            </p>
          </div>
          <div className="space-y-2 p-4 rounded-lg bg-background/50 border border-border/40">
            <p className="font-medium text-foreground">🔒 Zero Server Dependencies</p>
            <p>
              • Protected with Web Crypto <strong>SHA-256</strong> passcode encryption.
            </p>
            <p>
              • Operates 100% on <strong>Vercel</strong> and your custom domain without needing any external database or local backend server.
            </p>
            <p>
              • You can change the security code anytime via the sidebar button.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
