/**
 * Admin Authentication Service
 * 
 * Works 100% client-side with zero external database or local server dependencies.
 * Fully compatible with Vercel hosting and custom domains.
 * Uses Web Crypto API (SHA-256) for secure hash verification.
 */

const SALT = "amrit-silver-atelier-2026";
const AUTH_SESSION_KEY = "amrit_admin_auth_token";
const CUSTOM_HASH_KEY = "amrit_admin_custom_pwd_hash";

// Default password: amrit2026
// SHA-256 hash of ("amrit-silver-atelier-2026" + "amrit2026")
const DEFAULT_HASH = "92db8fc519f72d7b7a68c7ed67c42c3933ef6516b1773b4f27dab8623f25db52";

export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(SALT + password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_SESSION_KEY) === "valid_session";
}

export function setAuthenticated(valid: boolean): void {
  if (typeof window === "undefined") return;
  if (valid) {
    sessionStorage.setItem(AUTH_SESSION_KEY, "valid_session");
  } else {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  }
}

export async function verifyPassword(inputPassword: string): Promise<boolean> {
  const inputHash = await hashPassword(inputPassword);
  const storedHash = localStorage.getItem(CUSTOM_HASH_KEY) || DEFAULT_HASH;
  return inputHash === storedHash;
}

export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
  const isValid = await verifyPassword(currentPassword);
  if (!isValid) {
    return { success: false, error: "Current password is incorrect." };
  }
  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: "New password must be at least 6 characters long." };
  }
  const newHash = await hashPassword(newPassword);
  localStorage.setItem(CUSTOM_HASH_KEY, newHash);
  return { success: true };
}

export function resetPasswordToDefault(): void {
  localStorage.removeItem(CUSTOM_HASH_KEY);
}
