import { createFileRoute, Outlet, Link, useLocation } from "@tanstack/react-router";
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
  ShieldAlert,
  Eye,
  EyeOff,
  Copy,
  Check,
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  isValidVaultToken,
  isAuthenticated,
  setAuthenticated,
  verifyPassword,
  changeAdminPassword,
  getLockoutRemainingSeconds,
} from "@/lib/admin-auth";

export const Route = createFileRoute("/vault/$vaultToken")({
  component: VaultLayoutRoute,
  errorComponent: VaultErrorFallback,
});

function VaultErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  const handleAutoRepair = () => {
    try {
      localStorage.removeItem("amrit-admin-products");
      localStorage.removeItem("amrit-admin-products-initialized");
      localStorage.removeItem("amrit_real_analytics_v2");
      localStorage.removeItem("amrit_live_heartbeats_v2");
      localStorage.removeItem("amrit-admin-categories");
    } catch {}
    reset();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-md bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl p-8 shadow-2xl space-y-5">
        <div className="inline-flex p-3 rounded-full bg-accent/10 border border-accent/20 text-accent mx-auto">
          <ShieldAlert size={32} />
        </div>
        <div>
          <h2 className="font-display text-2xl text-foreground">Atelier Vault Self-Healing Intercept</h2>
          <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto mt-2">
            The vault caught a state synchronization error. Click below to auto-repair cached browser data and restore the vault controls.
          </p>
        </div>

        {error?.message && (
          <div className="p-3 rounded-lg bg-background border border-border/60 text-[11px] font-mono text-muted-foreground text-left overflow-auto max-h-24">
            {error.message}
          </div>
        )}

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleAutoRepair}
            className="px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-xs uppercase tracking-[0.2em] font-semibold hover:bg-accent/90 transition-all shadow-md"
          >
            Auto-Repair & Restore
          </button>
          <a
            href="/"
            className="px-5 py-2.5 rounded-lg border border-border text-xs uppercase tracking-[0.2em] text-foreground hover:bg-secondary/50 transition-all"
          >
            Return to Atelier
          </a>
        </div>
      </div>
    </div>
  );
}

function VaultLayoutRoute() {
  const { vaultToken } = Route.useParams();

  // Stealth 404: If the 800-char token is invalid or missing, render identical 404
  if (!isValidVaultToken(vaultToken)) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
        <div className="w-full max-w-md space-y-4">
          <h1 className="font-display text-7xl text-foreground font-semibold">404</h1>
          <h2 className="font-display text-2xl text-foreground">Page Not Found</h2>
          <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
            The requested boutique resource could not be found or has been relocated.
          </p>
          <div className="pt-4">
            <a
              href="/"
              className="inline-flex items-center px-6 py-2.5 rounded-full border border-border text-xs uppercase tracking-[0.25em] text-foreground hover:bg-foreground hover:text-background transition-all"
            >
              Return to Atelier
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <AdminLayout vaultToken={vaultToken} />;
}

function AdminLayout({ vaultToken }: { vaultToken: string }) {
  const [authenticated, setAuthState] = useState<boolean>(false);
  const [checkingAuth, setCheckingAuth] = useState<boolean>(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [changePwdOpen, setChangePwdOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Change password modal states
  const [currPwd, setCurrPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [pwdMsg, setPwdMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Reactive current location
  const location = useLocation();
  const currentPath = location.pathname;

  const basePath = `/vault/${vaultToken}`;
  const navItems = [
    { to: basePath, label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: `${basePath}/products`, label: "Products", icon: Package },
    { to: `${basePath}/theme`, label: "Theme", icon: Palette },
  ];

  useEffect(() => {
    setAuthState(isAuthenticated());
    setLockoutSeconds(getLockoutRemainingSeconds());
    setCheckingAuth(false);
  }, []);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const interval = setInterval(() => {
      const rem = getLockoutRemainingSeconds();
      setLockoutSeconds(rem);
      if (rem <= 0) {
        clearInterval(interval);
        setLoginError("");
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutSeconds]);

  const handleCopySecretLink = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    toast.success("Secret Vault Link copied to clipboard!");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    if (lockoutSeconds > 0) return;

    setIsSubmitting(true);
    setLoginError("");

    try {
      const res = await verifyPassword(password);
      if (res.valid) {
        setAuthenticated(true);
        setAuthState(true);
        setPassword("");
        setLoginError("");
      } else if (res.locked) {
        setLockoutSeconds(res.lockoutSeconds || 900);
        setLoginError(`Security lockout triggered. Max attempts exceeded. Try again in ${Math.ceil((res.lockoutSeconds || 900) / 60)} minutes.`);
      } else {
        const rem = res.remainingAttempts ?? 0;
        setRemainingAttempts(rem);
        setLoginError(`Incorrect security code. ${rem} attempt${rem === 1 ? "" : "s"} remaining before temporary lockout.`);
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
    const isLocked = lockoutSeconds > 0;

    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl p-8 md:p-10 shadow-2xl relative z-10 space-y-8">
          <div className="text-center space-y-3">
            <div className={`inline-flex p-3 rounded-full border mb-2 ${isLocked ? "bg-destructive/10 border-destructive/30 text-destructive animate-pulse" : "bg-accent/10 border-accent/20 text-accent"}`}>
              {isLocked ? <ShieldAlert size={28} /> : <Lock size={28} />}
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="font-display text-2xl">Amrit</span>
              <span className="script text-2xl text-gold-gradient">Silver</span>
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-[0.25em]">
              Private Atelier Vault
            </p>
            <p className="text-xs text-muted-foreground/80 max-w-xs mx-auto">
              {isLocked
                ? `System locked due to failed attempts. Please wait ${Math.floor(lockoutSeconds / 60)}m ${lockoutSeconds % 60}s.`
                : "Enter master authorization passcode to unlock boutique controls."}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Passcode
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  disabled={isLocked}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter passcode..."
                  autoFocus
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border/80 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent pr-11 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs leading-relaxed animate-shake">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting || isLocked || !password.trim()}
              className="w-full py-3 px-4 rounded-lg bg-accent text-accent-foreground text-xs uppercase tracking-[0.2em] font-semibold hover:bg-accent/90 transition-all shadow-md active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 rounded-full border-2 border-accent-foreground border-t-transparent animate-spin" />
              ) : isLocked ? (
                `Locked (${Math.floor(lockoutSeconds / 60)}m ${lockoutSeconds % 60}s)`
              ) : (
                "Authorize & Enter"
              )}
            </button>
          </form>

          <div className="pt-2 border-t border-border/40 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-[0.2em]"
            >
              <ArrowLeft size={14} />
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ─── Authenticated Admin Dashboard Layout ────────────────────────────────
  return (
    <AdminProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside
          className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-card border-r border-border/60 flex flex-col z-40 transition-transform duration-300 md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Sidebar Header */}
          <div className="p-6 border-b border-border/60 flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-xl text-foreground">Amrit</span>
                <span className="script text-xl text-gold-gradient">Silver</span>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.25em] mt-0.5">
                Atelier Vault
              </p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Secure Session Active" />
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = item.exact
                ? currentPath === item.to || currentPath === `${item.to}/`
                : currentPath.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-sans transition-all ${
                    isActive
                      ? "bg-accent text-accent-foreground font-semibold shadow-sm"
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
              onClick={handleCopySecretLink}
              className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              title="Copy secret 800-character URL"
            >
              {copiedLink ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              <span>{copiedLink ? "Link Copied!" : "Copy Vault Link"}</span>
            </button>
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
              <span className="font-display text-lg">Amrit Vault</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopySecretLink}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground"
                title="Copy URL"
              >
                {copiedLink ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
              </button>
              <button
                onClick={handleLogout}
                className="p-2 rounded-md text-destructive hover:bg-destructive/10"
                title="Lock Session"
              >
                <LogOut size={18} />
              </button>
            </div>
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
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-2">
                <KeyRound size={18} className="text-accent" />
                <h3 className="font-display text-lg">Change Passcode</h3>
              </div>
              <button
                onClick={() => setChangePwdOpen(false)}
                className="p-1 rounded-md text-muted-foreground hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">
                  Current Passcode
                </label>
                <input
                  type="password"
                  value={currPwd}
                  onChange={(e) => setCurrPwd(e.target.value)}
                  placeholder="Enter current code..."
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1.5">
                  New Passcode (Min 6 chars)
                </label>
                <input
                  type="password"
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  placeholder="Enter new code..."
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                  required
                />
              </div>

              {pwdMsg && (
                <div
                  className={`p-2.5 rounded-lg text-xs leading-relaxed ${
                    pwdMsg.type === "success"
                      ? "bg-emerald-950/40 text-emerald-300 border border-emerald-800/40"
                      : "bg-destructive/10 text-destructive border border-destructive/20"
                  }`}
                >
                  {pwdMsg.text}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setChangePwdOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs border border-border hover:bg-secondary/50 text-muted-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs bg-accent text-accent-foreground font-semibold hover:bg-accent/90"
                >
                  Update Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminProvider>
  );
}

