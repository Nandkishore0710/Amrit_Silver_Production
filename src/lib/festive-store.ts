/**
 * Festive Store — manages seasonal festive overlays (e.g. Diwali).
 * Can be toggled on/off from the Admin Panel with instant live reflection.
 */

const DIWALI_KEY = "amrit_diwali_festive_mode";

export function isDiwaliActive(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const val = localStorage.getItem(DIWALI_KEY);
    // If not set on this device yet, default to active for Shubh Deepawali season!
    if (val === null) return true;
    return val === "true";
  } catch {}
  return true;
}

export function setDiwaliActive(active: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(DIWALI_KEY, active ? "true" : "false");
  window.dispatchEvent(new CustomEvent("amrit-diwali-change", { detail: { active } }));

  // Global cross-device broadcast to /api/config
  fetch("/api/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ diwaliActive: active }),
  }).catch(() => {});
}

export async function syncDiwaliWithServer(): Promise<boolean | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/api/config", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { diwaliActive?: boolean };
    if (typeof data?.diwaliActive === "boolean") {
      const current = localStorage.getItem(DIWALI_KEY);
      const expected = data.diwaliActive ? "true" : "false";
      if (current !== expected) {
        localStorage.setItem(DIWALI_KEY, expected);
        window.dispatchEvent(new CustomEvent("amrit-diwali-change", { detail: { active: data.diwaliActive } }));
      }
      return data.diwaliActive;
    }
  } catch {}
  return null;
}

