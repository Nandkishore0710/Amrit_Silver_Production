import { createFileRoute, Outlet, Link, useRouter } from "@tanstack/react-router";
import { AdminProvider } from "@/lib/admin-context";
import {
  LayoutDashboard,
  Package,
  Palette,
  ArrowLeft,
  Menu,
  X,
  Lock,
  LogOut,
  KeyRound,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";
import { useState, useEffect } from "react";
import {
  isAuthenticated,
  setAuthenticated,
  verifyPassword,
  changeAdminPassword,
} from "@/lib/admin-auth";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const navItems = [
  { to: "/admin" as const, label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products" as const, label: "Products", icon: Package },
  { to: "/admin/theme" as const, label: "Theme", icon: Palette },
];

function AdminLayout() {
  const [authenticated, setAuthState] = useState<boolean>(false);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [changePwdOpen, setChangePwdOpen] = useState(false);

  // Change password modal states
  const [currPwd, setCurrPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [pwdMsg, setPwdMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const router = useRouter();
  const currentPath = router.state.location.pathname;

  useEffect(() => {
    setAuthState(isAuthenticated());
    setCheckingAuth(false);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    setIsSubmitting(true);
    setLoginError("");

    try {
      const valid = await verifyPassword(password);
      if (valid) {
        setAuthenticated(true);
        setAuthState(true);
        setPassword("");
      } else {
        setLoginError("Incorrect security code. Please check and try again.");
      }
    } catch (err) {
      setLoginError("Verification failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setAuthState(false);
    setPassword("");
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMsg(null);
    const res = await changeAdminPassword(currPwd, newPwd);
    if (res.success) {
      setPwdMsg({ type: "success", text: "Security code updated successfully!" });
      setCurrPwd("");
      setNewPwd("");
      setTimeout(() => setChangePwdOpen(false), 1500);
    } else {
      setPwdMsg({ type: "error", text: res.error || "Failed to change security code." });
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
      </div>
    );
  }

  // ─── Security Lock Screen ────────────────────────────────────────────────
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl p-8 md:p-10 shadow-2xl relative z-10 space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex p-3 rounded-full bg-accent/10 border border-accent/20 text-accent mb-2">
              <Lock size={28} />
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="font-display text-3xl tracking-tight text-foreground">Amrit</span>
              <span className="script text-3xl text-gold-gradient">Silver</span>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Atelier Management Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Security Passcode
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (loginError) setLoginError("");
                  }}
                  autoFocus
                  placeholder="Enter administrator code"
                  className="w-full pl-4 pr-11 py-3 rounded-lg bg-background border border-border/80 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent transition-all placeholder:text-muted-foreground/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-md p-2.5 text-center">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !password.trim()}
              className="w-full py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm tracking-wide uppercase hover:bg-accent/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-accent/10"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck size={16} />
                  Authenticate
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-border/60 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={14} />
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── Authenticated Admin Panel ───────────────────────────────────────────
  return (
    <AdminProvider>
      <div className="min-h-screen bg-background flex">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border/60 flex flex-col transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
        >
          <div className="p-6 border-b border-border/60 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl text-foreground">Amrit</span>
                <span className="script text-2xl text-gold-gradient">Silver</span>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] mt-0.5">
                Atelier Admin
              </p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Secure Session Active" />
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = item.exact
                ? currentPath === item.to
                : currentPath.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-sans transition-colors ${
                    isActive
                      ? "bg-accent text-accent-foreground font-medium shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer Controls */}
          <div className="p-4 border-t border-border/60 space-y-1">
            <button
              onClick={() => {
                setPwdMsg(null);
                setChangePwdOpen(true);
              }}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            >
              <KeyRound size={16} />
              Change Passcode
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut size={16} />
              End Session
            </button>
            <Link
              to="/"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors pt-2"
            >
              <ArrowLeft size={16} />
              Back to Storefront
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0">
          {/* Mobile header */}
          <div className="sticky top-0 z-30 md:hidden bg-card border-b border-border/60 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-md hover:bg-secondary/50 text-foreground"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <span className="font-display text-lg">Amrit Admin</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-md text-destructive hover:bg-destructive/10"
              title="Lock Session"
            >
              <LogOut size={18} />
            </button>
          </div>

          <div className="p-6 md:p-10 max-w-[1400px]">
            <Outlet />
          </div>
        </main>
      </div>

      {/* ─── Change Password Modal ────────────────────────────────────────── */}
      {changePwdOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setChangePwdOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-2xl border border-border/70 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-foreground font-display text-xl">
                <KeyRound size={20} className="text-accent" />
                <h3>Change Passcode</h3>
              </div>
              <button
                onClick={() => setChangePwdOpen(false)}
                className="p-1 rounded text-muted-foreground hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                  Current Passcode
                </label>
                <input
                  type="password"
                  value={currPwd}
                  onChange={(e) => setCurrPwd(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border/70 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Enter current code"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                  New Passcode (min. 6 characters)
                </label>
                <input
                  type="password"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border/70 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                  placeholder="Enter new code"
                  required
                />
              </div>

              {pwdMsg && (
                <p
                  className={`text-xs p-2.5 rounded-md ${
                    pwdMsg.type === "success"
                      ? "text-emerald-400 bg-emerald-950/30 border border-emerald-800/40"
                      : "text-destructive bg-destructive/10 border border-destructive/20"
                  }`}
                >
                  {pwdMsg.text}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setChangePwdOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs border border-border/60 text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs bg-accent text-accent-foreground font-medium uppercase tracking-wider hover:bg-accent/90"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminProvider>
  );
}
