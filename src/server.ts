import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// ─── Real-Time Cross-Device Presence & Analytics Engine ─────────────────────
// Keeps phones, laptops, and tablets synchronized worldwide across all active devices
const activePresenceSessions = new Map<string, number>();

// Global Server-Side Configuration Store (Syncs active theme & festive mode across all devices)
const globalServerConfig = {
  theme: null as null | Record<string, string>,
  diwaliActive: true,
  lastUpdated: Date.now(),
};

// Server-side persistent counters across all connected devices
const serverAnalytics = {
  allTimeVisitors: 0,
  allTimePageViews: 0,
  uniqueVisitors: new Set<string>(),
  todayVisitors: new Set<string>(),
  todayKey: "",
  enquiries: 0,
};

function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getCleanLiveSessionsCount(): number {
  const now = Date.now();
  for (const [id, lastSeen] of activePresenceSessions.entries()) {
    if (now - lastSeen > 12000) {
      activePresenceSessions.delete(id);
    }
  }
  return Math.max(1, activePresenceSessions.size);
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);

    // 1. Cross-Device Live Presence API (Syncs laptops, phones, tablets)
    if (url.pathname === "/api/presence") {
      const corsHeaders = {
        "content-type": "application/json",
        "cache-control": "no-store, no-cache, must-revalidate",
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "Content-Type",
      };

      if (request.method === "OPTIONS") {
        return new Response(null, { headers: corsHeaders });
      }

      const now = Date.now();

      if (request.method === "POST") {
        try {
          const body = (await request.json().catch(() => ({}))) as { id?: string; action?: string };
          const id = body?.id || request.headers.get("x-forwarded-for") || `ip_${Math.random().toString(36).substring(2, 8)}`;
          
          if (body?.action === "leave") {
            activePresenceSessions.delete(id);
          } else {
            activePresenceSessions.set(id, now);

            // Server-side unique visitor tracking across all devices
            const today = getTodayString();
            if (serverAnalytics.todayKey !== today) {
              serverAnalytics.todayKey = today;
              serverAnalytics.todayVisitors.clear();
            }
            serverAnalytics.uniqueVisitors.add(id);
            serverAnalytics.todayVisitors.add(id);
          }
        } catch {}
      }

      const liveCount = getCleanLiveSessionsCount();
      const totalVisitors = Math.max(serverAnalytics.uniqueVisitors.size, liveCount);
      const todayVisitors = Math.max(serverAnalytics.todayVisitors.size, liveCount);

      return new Response(JSON.stringify({ liveCount, totalVisitors, todayVisitors, timestamp: now }), {
        headers: corsHeaders,
      });
    }

    // 2. Global Cross-Device Config & Theme API (Syncs themes & festive mode across all phones, tablets & laptops)
    if (url.pathname === "/api/config") {
      const corsHeaders = {
        "content-type": "application/json",
        "cache-control": "no-store, no-cache, must-revalidate",
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "Content-Type",
      };

      if (request.method === "OPTIONS") {
        return new Response(null, { headers: corsHeaders });
      }

      if (request.method === "POST") {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            theme?: Record<string, string>;
            diwaliActive?: boolean;
          };
          if (body?.theme && typeof body.theme === "object") {
            globalServerConfig.theme = body.theme;
          }
          if (typeof body?.diwaliActive === "boolean") {
            globalServerConfig.diwaliActive = body.diwaliActive;
          }
          globalServerConfig.lastUpdated = Date.now();
        } catch {}
      }

      return new Response(JSON.stringify(globalServerConfig), {
        headers: corsHeaders,
      });
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
