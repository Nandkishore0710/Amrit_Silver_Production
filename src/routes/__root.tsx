import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Amrit Silver — Heirloom Handcrafted Silver, Reimagined" },
      { name: "description", content: "Amrit Silver crafts handmade silver jewellery, phone covers, idols, rudraksh & antiques — heirloom pieces shaped by generations of Indian silversmiths." },
      { property: "og:title", content: "Amrit Silver — Heirloom Handcrafted Silver, Reimagined" },
      { property: "og:description", content: "Amrit Silver crafts handmade silver jewellery, phone covers, idols, rudraksh & antiques — heirloom pieces shaped by generations of Indian silversmiths." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Amrit Silver — Heirloom Handcrafted Silver, Reimagined" },
      { name: "twitter:description", content: "Amrit Silver crafts handmade silver jewellery, phone covers, idols, rudraksh & antiques — heirloom pieces shaped by generations of Indian silversmiths." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/39924e47-a85e-484d-a967-5e99d66d136a/id-preview-5b5cb536--42d5937a-0484-494d-ad58-72de58982caf.lovable.app-1783517416187.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/39924e47-a85e-484d-a967-5e99d66d136a/id-preview-5b5cb536--42d5937a-0484-494d-ad58-72de58982caf.lovable.app-1783517416187.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "dns-prefetch", href: "https://fonts.googleapis.com" },
      { rel: "dns-prefetch", href: "https://fonts.gstatic.com" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "preload",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400&family=Jost:wght@300&display=swap",
        as: "style",
      },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Jost:wght@300;400;500&family=Marck+Script&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("amrit-admin-theme-v3");var c=t?JSON.parse(t):{"background":"#3E0613","foreground":"#FFFBF2","body-bg":"#3E0613","card":"#580A1F","card-foreground":"#FFFBF2","primary":"#FFFBF2","primary-foreground":"#26030B","secondary":"#580A1F","secondary-foreground":"#FFFBF2","accent":"#FFB800","accent-foreground":"#26030B","muted":"#580A1F","muted-foreground":"#FDE68A","border":"rgba(255, 184, 0, 0.28)","gold":"#FFB800","gold-soft":"#FDE047","silver":"#C0C0C0","wine":"#3E0613","wine-dark":"#26030B","wine-light":"#580A1F","nav-bg":"#3E0613","nav-text":"#FFFBF2","nav-hover":"#FFB800","nav-border":"rgba(255, 184, 0, 0.28)","hero-bg":"#3E0613","hero-heading":"#FFFBF2","hero-accent":"#FFB800","hero-text":"#FDE68A","hero-cta":"#FFFBF2","marquee-bg":"#26030B","marquee-text":"#FFFBF2","marquee-dot":"#FFB800","collections-bg":"#3E0613","collections-heading":"#FFFBF2","collection-card-bg":"#FFFFFF","collection-card-title":"#FFFBF2","collection-card-text":"#FDE68A","collection-link":"#FFFBF2","craft-bg":"#26030B","craft-heading":"#FFFBF2","craft-text":"#FDE68A","craft-stat":"#FFB800","ethos-bg":"#3E0613","ethos-watermark":"rgba(255, 255, 255, 0.06)","testimonials-bg":"#26030B","testimonial-quote":"#FFFBF2","testimonial-author":"#FDE68A","footer-bg":"#3E0613","footer-heading":"#FFFBF2","footer-accent":"#FFB800","footer-link":"#FFB800","footer-copy":"#FDE68A","catalog-bg":"#3E0613","catalog-title":"#FFFBF2","catalog-price":"#FFB800","catalog-card-bg":"#FFFFFF","catalog-card-border":"rgba(255, 184, 0, 0.28)","catalog-filter-active":"#FFFBF2","catalog-filter-inactive":"#FDE68A","catalog-cta-bg":"#26030B","detail-bg":"#3E0613","detail-title":"#FFFBF2","detail-price":"#FFB800","detail-selector-bg":"#580A1F","detail-selector-text":"#FFFBF2","detail-btn-bg":"#FFFBF2","detail-btn-text":"#26030B","cart-bg":"#3E0613","cart-card-bg":"#580A1F","cart-checkout-bg":"#FFB800","cart-checkout-text":"#26030B"};if(c){var r=document.documentElement;for(var k in c){if(c[k])r.style.setProperty("--"+k,c[k]);}}}catch(e){}})();`,
          }}
        />
        {/* Vercel Official Web Analytics & Real-Time Speed Insights */}
        <script defer src="/_vercel/insights/script.js" />
        <script defer src="/_vercel/speed-insights/script.js" />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

import { Toaster, toast } from "sonner";
import { CartProvider } from "@/lib/cart";
import { loadTheme, applyThemeToDOM, syncThemeWithServer } from "@/lib/theme-store";
import { DiwaliLayer } from "@/components/DiwaliLayer";
import { syncDiwaliWithServer } from "@/lib/festive-store";
import { armSecretAdminShortcut } from "@/lib/admin-auth";
import { recordPageView, updateHeartbeat, removeHeartbeat } from "@/lib/analytics-store";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    // Record page view analytics & start live presence heartbeat (<1s latency)
    if (typeof window !== "undefined") {
      recordPageView(window.location.pathname);
      updateHeartbeat();
      const heartbeatInterval = setInterval(updateHeartbeat, 3000);

      const handleUnload = () => removeHeartbeat();
      window.addEventListener("beforeunload", handleUnload);

      // Apply saved theme customizations on initial load
      const syncTheme = () => {
        const savedTheme = loadTheme();
        applyThemeToDOM(savedTheme);
      };

      syncTheme();

      // Pull latest active theme and festive mode from server (instant cross-device sync)
      syncThemeWithServer();
      syncDiwaliWithServer();
      const configSyncInterval = setInterval(() => {
        syncThemeWithServer();
        syncDiwaliWithServer();
      }, 8000);

      // Listen for live theme changes from other tabs or admin panel
      window.addEventListener("amrit-theme-change", syncTheme);
      window.addEventListener("storage", syncTheme);

      // Two-stage secret combo: Step 1 = Ctrl+Shift+A (arms 10s window)
      const handleKeyDown = (e: KeyboardEvent) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
          e.preventDefault();
          armSecretAdminShortcut(10000);
          toast("Atelier Access Gate armed (10s) — tap Trademark ® symbol to verify", {
            duration: 4500,
          });
        }
      };
      window.addEventListener("keydown", handleKeyDown);

      return () => {
        clearInterval(heartbeatInterval);
        clearInterval(configSyncInterval);
        removeHeartbeat();
        window.removeEventListener("beforeunload", handleUnload);
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("amrit-theme-change", syncTheme);
        window.removeEventListener("storage", syncTheme);
      };
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <DiwaliLayer />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
        <Toaster />
      </CartProvider>
    </QueryClientProvider>
  );
}

