/**
 * Festive Store — manages seasonal festive overlays (e.g. Diwali).
 * Can be toggled on/off from the Admin Panel with instant live reflection.
 */

const DIWALI_KEY = "amrit_diwali_festive_mode";

export function isDiwaliActive(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(DIWALI_KEY) === "true";
  } catch {}
  return false;
}

export function setDiwaliActive(active: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(DIWALI_KEY, active ? "true" : "false");
  window.dispatchEvent(new CustomEvent("amrit-diwali-change", { detail: { active } }));
}

