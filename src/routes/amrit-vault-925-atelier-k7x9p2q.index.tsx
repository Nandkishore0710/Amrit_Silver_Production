import { createFileRoute, Link } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import {
  Package,
  Palette,
  TrendingUp,
  Layers,
  Users,
  Calendar,
  MessageCircle,
  Eye,
  Activity,
  ArrowRight,
  Filter,
} from "lucide-react";
import { useState, useEffect } from "react";
import {
  SECRET_ADMIN_PATH,
} from "@/lib/admin-auth";
import {
  loadAnalytics,
  getAnalyticsSummary,
  getMetricsForDate,
  getRecentDaysTrend,
  formatDateKey,
  type DayMetrics,
  type AnalyticsData,
} from "@/lib/analytics-store";

export const Route = createFileRoute("/amrit-vault-925-atelier-k7x9p2q/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const { products, categories, premadeThemes, customThemes } = useAdmin();

  // Analytics state
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(loadAnalytics);
  const [selectedDate, setSelectedDate] = useState<string>(formatDateKey());
  const [dateRangeFilter, setDateRangeFilter] = useState<"today" | "yesterday" | "week" | "month" | "custom">("today");

  // Reload analytics on event
  useEffect(() => {
    const handleUpdate = () => {
      setAnalyticsData(loadAnalytics());
    };
    window.addEventListener("amrit-analytics-change", handleUpdate);
    const interval = setInterval(handleUpdate, 5000); // Live poll every 5s
    return () => {
      window.removeEventListener("amrit-analytics-change", handleUpdate);
      clearInterval(interval);
    };
  }, []);

  const summary = getAnalyticsSummary(analyticsData);
  const selectedDayMetrics: DayMetrics = getMetricsForDate(selectedDate, analyticsData);
  const trendDays = getRecentDaysTrend(14, analyticsData);
  const maxDayVisitors = Math.max(...trendDays.map((d) => d.visitors), 1);

  // Quick date presets
  const applyPreset = (preset: "today" | "yesterday" | "week" | "month") => {
    setDateRangeFilter(preset);
    const now = new Date();
    if (preset === "today") {
      setSelectedDate(formatDateKey(now));
    } else if (preset === "yesterday") {
      const yest = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      setSelectedDate(formatDateKey(yest));
    } else if (preset === "week") {
      setSelectedDate(formatDateKey(now));
    } else if (preset === "month") {
      setSelectedDate(formatDateKey(now));
    }
  };

  const catalogStats = [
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
    <div className="space-y-10">
      {/* Header with Live Shopper Badge (Vercel badge removed) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/50 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              Atelier Dashboard
            </h2>
            <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 font-medium">
              Vault Secure
            </span>
          </div>
          <p className="text-muted-foreground mt-1 text-sm font-light">
            Real-time storefront metrics, live visitor traffic, and bespoke silver catalog.
          </p>
        </div>

        {/* Live Users Pulsing Beacon & Vercel Insights Link */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs font-mono shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-bold text-sm text-emerald-200">{summary.liveNow}</span>
            <span className="text-emerald-400/90 font-sans tracking-wide">Live on Site</span>
          </div>

          <a
            href="https://vercel.com/analytics"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-background border border-border/70 text-xs text-muted-foreground hover:text-foreground hover:border-accent/60 transition-colors"
            title="Open Vercel Web Analytics Live Edge Dashboard"
          >
            <span>Vercel Edge Feed</span>
            <ArrowRight size={13} className="-rotate-45" />
          </a>
        </div>
      </div>

      {/* ─── Real-Time Traffic & Visitor Analytics Counters ───────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-accent" />
            <h3 className="font-display text-xl text-foreground">
              Audience & Visitor Intelligence
            </h3>
          </div>
          <span className="text-xs text-muted-foreground">
            Auto-syncs across active browsing sessions
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Live Now */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-2 relative overflow-hidden group hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
              <span>Active Now</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="font-display text-4xl font-semibold text-emerald-400">
              {summary.liveNow}
            </p>
            <p className="text-[11px] text-muted-foreground/80">
              Browsing handcrafted collection live
            </p>
          </div>

          {/* 2. Total Visitors Seen Website */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-2 group hover:border-accent/40 transition-colors">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
              <span>Total Visitors</span>
              <Users size={16} className="text-accent" />
            </div>
            <p className="font-display text-4xl font-semibold text-foreground">
              {summary.totalVisitors.toLocaleString()}
            </p>
            <p className="text-[11px] text-muted-foreground/80">
              All-time unique shoppers seen site
            </p>
          </div>

          {/* 3. This Week Counter */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-2 group hover:border-accent/40 transition-colors">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
              <span>This Week</span>
              <Calendar size={16} className="text-gold" />
            </div>
            <p className="font-display text-4xl font-semibold text-gold">
              {summary.weekVisitors.toLocaleString()}
            </p>
            <p className="text-[11px] text-muted-foreground/80">
              Last 7 days unique visits
            </p>
          </div>

          {/* 4. This Month Counter */}
          <div className="bg-card rounded-2xl border border-border/70 p-5 space-y-2 group hover:border-accent/40 transition-colors">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
              <span>This Month</span>
              <TrendingUp size={16} className="text-accent" />
            </div>
            <p className="font-display text-4xl font-semibold text-foreground">
              {summary.monthVisitors.toLocaleString()}
            </p>
            <p className="text-[11px] text-muted-foreground/80">
              Past 30 days active traffic
            </p>
          </div>
        </div>
      </div>

      {/* ─── Specific Day Selector & Detailed Breakdown ─────────────────────── */}
      <div className="bg-card rounded-2xl border border-border/80 p-6 md:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/50 pb-5">
          <div>
            <h4 className="font-display text-2xl text-foreground flex items-center gap-2">
              <Filter size={20} className="text-accent" />
              Day-by-Day Traffic Breakdown
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              Select any specific date or quick interval to view visitors, views, and enquiries.
            </p>
          </div>

          {/* Date Selector Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-background p-1 border border-border/70 text-xs">
              <button
                type="button"
                onClick={() => applyPreset("today")}
                className={`px-3 py-1.5 rounded-md font-sans transition-all ${
                  dateRangeFilter === "today"
                    ? "bg-accent text-accent-foreground font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => applyPreset("yesterday")}
                className={`px-3 py-1.5 rounded-md font-sans transition-all ${
                  dateRangeFilter === "yesterday"
                    ? "bg-accent text-accent-foreground font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Yesterday
              </button>
              <button
                type="button"
                onClick={() => applyPreset("week")}
                className={`px-3 py-1.5 rounded-md font-sans transition-all ${
                  dateRangeFilter === "week"
                    ? "bg-accent text-accent-foreground font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Past 7d
              </button>
            </div>

            {/* Custom Specific Date Picker */}
            <div className="flex items-center gap-2 bg-background px-3 py-1.5 rounded-lg border border-border/70 text-xs">
              <Calendar size={14} className="text-muted-foreground" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setDateRangeFilter("custom");
                }}
                className="bg-transparent text-foreground text-xs font-mono focus:outline-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Selected Day Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-background/60 border border-border/60">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
              <span>Visitors</span>
              <Users size={14} className="text-accent" />
            </div>
            <p className="font-display text-2xl font-bold text-accent">
              {selectedDayMetrics.visitors}
            </p>
            <span className="text-[10px] text-muted-foreground">Unique for {selectedDate}</span>
          </div>

          <div className="p-4 rounded-xl bg-background/60 border border-border/60">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
              <span>Page Views</span>
              <Eye size={14} className="text-foreground" />
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              {selectedDayMetrics.pageViews}
            </p>
            <span className="text-[10px] text-muted-foreground">Impressions on {selectedDate}</span>
          </div>

          <div className="p-4 rounded-xl bg-background/60 border border-border/60">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
              <span>Enquiries</span>
              <MessageCircle size={14} className="text-emerald-400" />
            </div>
            <p className="font-display text-2xl font-bold text-emerald-400">
              {selectedDayMetrics.enquiries}
            </p>
            <span className="text-[10px] text-muted-foreground">WhatsApp leads initiated</span>
          </div>

          <div className="p-4 rounded-xl bg-background/60 border border-border/60">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
              <span>Top Category</span>
              <Layers size={14} className="text-gold" />
            </div>
            <p className="font-display text-lg font-bold text-gold truncate">
              {selectedDayMetrics.topCategory}
            </p>
            <span className="text-[10px] text-muted-foreground">Highest shopper engagement</span>
          </div>
        </div>

        {/* 14-Day Visual Trend Bar Graph */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3 text-xs text-muted-foreground">
            <span>14-Day Visitor Volume History</span>
            <span className="text-[11px] font-mono">Selected: {selectedDate}</span>
          </div>

          <div className="h-32 flex items-end gap-2 pt-4 px-2 bg-background/40 rounded-xl border border-border/40">
            {trendDays.map((d) => {
              const heightPct = Math.max(12, Math.round((d.visitors / maxDayVisitors) * 100));
              const isSelected = d.date === selectedDate;

              return (
                <div
                  key={d.date}
                  onClick={() => {
                    setSelectedDate(d.date);
                    setDateRangeFilter("custom");
                  }}
                  className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group"
                  title={`${d.date}: ${d.visitors} visitors, ${d.pageViews} views`}
                >
                  <div className="text-[9px] text-muted-foreground/60 mb-1 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                    {d.visitors}
                  </div>
                  <div
                    className={`w-full rounded-t transition-all ${
                      isSelected
                        ? "bg-accent shadow-[0_0_10px_var(--accent)]"
                        : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className={`text-[9px] mt-1.5 font-mono truncate ${isSelected ? "text-accent font-bold" : "text-muted-foreground/60"}`}>
                    {d.date.slice(8)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Catalog Overview & Quick Actions ─────────────────────────────── */}
      <div className="space-y-4">
        <h3 className="font-display text-xl text-foreground">
          Bespoke Collection & Styling
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {catalogStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-xl border border-border/60 p-5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {stat.label}
                </span>
                <stat.icon size={18} className={stat.color} />
              </div>
              <p className="font-display text-3xl text-foreground font-semibold">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick navigation cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to={`${SECRET_ADMIN_PATH}/products`}
          className="group bg-card rounded-2xl border border-border/70 p-6 hover:border-accent transition-all hover:shadow-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Package size={22} className="text-accent" />
                <h3 className="font-display text-2xl text-foreground">
                  Manage Products & Dual Prices
                </h3>
              </div>
              <ArrowRight size={18} className="text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Add new pieces, edit active and cut MRP prices, manage categories, and update device models. Currently {products.length} products active.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {categoryCounts.map((c) => (
              <span
                key={c.name}
                className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-mono"
              >
                {c.name} ({c.count})
              </span>
            ))}
          </div>
        </Link>

        <Link
          to={`${SECRET_ADMIN_PATH}/theme`}
          className="group bg-card rounded-2xl border border-border/70 p-6 hover:border-accent transition-all hover:shadow-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Palette size={22} className="text-accent" />
                <h3 className="font-display text-2xl text-foreground">
                  Theme & Component Customizer
                </h3>
              </div>
              <ArrowRight size={18} className="text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Granular component-by-component color styling, live sectional previews, Diwali festive overlay toggles, and instant theme export.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-accent">
            <span>{premadeThemes.length} Premade Palettes</span>
            <span>•</span>
            <span>{customThemes.length} Custom Themes</span>
          </div>
        </Link>
      </div>
    </div>
  );
}

