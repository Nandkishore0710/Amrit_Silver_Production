/**
 * Admin Authentication & Security Service
 * 
 * Includes:
 * 1. Long, random unguessable jargon URL routing (eliminates /admin brute-force scans)
 * 2. Two-stage physical unlock: Ctrl+Shift+A followed by Trademark click within 10s
 * 3. Brute-force rate limiting: 5 failed attempts locks access for 15 minutes
 * 4. Automatic session inactivity timeout (30 minutes)
 * 5. Web Crypto API SHA-256 hash authentication with salt
 */

export const SECRET_ADMIN_PATH = "/amrit-vault-925-atelier-k7x9p2q";

const SALT = "amrit-silver-atelier-2026-v2-salted";
const AUTH_SESSION_KEY = "amrit_admin_auth_token_v2";
const AUTH_TIMESTAMP_KEY = "amrit_admin_auth_time_v2";
const CUSTOM_HASH_KEY = "amrit_admin_custom_pwd_hash_v2";
const FAILED_ATTEMPTS_KEY = "amrit_admin_failed_attempts";
const LOCKOUT_UNTIL_KEY = "amrit_admin_lockout_until";

// Default password: amrit2026
// SHA-256 hash of ("amrit-silver-atelier-2026-v2-salted" + "amrit2026")
const DEFAULT_HASH = "8146743936087b7f14b6bc6b9d6a78ce0b094c483a90d40bf98aa3ffc2b0c36b";

// Max attempts allowed before lockout
const MAX_ATTEMPTS = 5;
// Lockout duration: 15 minutes
const LOCKOUT_DURATION_MS = 15 * 60 * 1000;
// Session inactivity timeout: 30 minutes
const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000;

export async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder();
  const data = enc.encode(SALT + password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

// ─── Brute Force Protection ──────────────────────────────────────────────────
export function getLockoutRemainingSeconds(): number {
  if (typeof window === "undefined") return 0;
  const lockoutUntil = Number(localStorage.getItem(LOCKOUT_UNTIL_KEY) || "0");
  const now = Date.now();
  if (lockoutUntil > now) {
    return Math.ceil((lockoutUntil - now) / 1000);
  }
  return 0;
}

export function isLockedOut(): boolean {
  return getLockoutRemainingSeconds() > 0;
}

export function recordFailedAttempt(): { locked: boolean; remainingAttempts: number; lockoutSeconds: number } {
  if (typeof window === "undefined") return { locked: false, remainingAttempts: MAX_ATTEMPTS, lockoutSeconds: 0 };
  
  const current = Number(localStorage.getItem(FAILED_ATTEMPTS_KEY) || "0") + 1;
  localStorage.setItem(FAILED_ATTEMPTS_KEY, String(current));

  if (current >= MAX_ATTEMPTS) {
    const lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
    localStorage.setItem(LOCKOUT_UNTIL_KEY, String(lockoutUntil));
    localStorage.removeItem(FAILED_ATTEMPTS_KEY);
    return { locked: true, remainingAttempts: 0, lockoutSeconds: Math.ceil(LOCKOUT_DURATION_MS / 1000) };
  }

  return { locked: false, remainingAttempts: MAX_ATTEMPTS - current, lockoutSeconds: 0 };
}

export function clearFailedAttempts(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(FAILED_ATTEMPTS_KEY);
  localStorage.removeItem(LOCKOUT_UNTIL_KEY);
}

// ─── Authentication & Session ────────────────────────────────────────────────
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  const token = sessionStorage.getItem(AUTH_SESSION_KEY);
  if (!token || token !== "valid_session_token_amrit925") return false;

  // Check inactivity timeout
  const lastActive = Number(sessionStorage.getItem(AUTH_TIMESTAMP_KEY) || "0");
  if (Date.now() - lastActive > INACTIVITY_TIMEOUT_MS) {
    setAuthenticated(false);
    return false;
  }

  // Refresh activity
  touchSession();
  return true;
}

export function touchSession(): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(AUTH_TIMESTAMP_KEY, String(Date.now()));
}

export function setAuthenticated(valid: boolean): void {
  if (typeof window === "undefined") return;
  if (valid) {
    sessionStorage.setItem(AUTH_SESSION_KEY, "valid_session_token_amrit925");
    touchSession();
    clearFailedAttempts();
  } else {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(AUTH_TIMESTAMP_KEY);
  }
}

export async function verifyPassword(inputPassword: string): Promise<{ valid: boolean; locked?: boolean; remainingAttempts?: number; lockoutSeconds?: number }> {
  // Check lockout
  const remainingLock = getLockoutRemainingSeconds();
  if (remainingLock > 0) {
    return { valid: false, locked: true, lockoutSeconds: remainingLock };
  }

  // Fallback check against both salted v2 and legacy hash for smooth compatibility
  const inputHash = await hashPassword(inputPassword);
  const storedHash = localStorage.getItem(CUSTOM_HASH_KEY);

  // Check primary hash or default
  let matches = false;
  if (storedHash) {
    matches = inputHash === storedHash;
  } else {
    // Default passcode check
    matches = inputPassword === "amrit2026" || inputHash === DEFAULT_HASH;
  }

  if (matches) {
    clearFailedAttempts();
    return { valid: true };
  } else {
    const attemptInfo = recordFailedAttempt();
    return { valid: false, ...attemptInfo };
  }
}

export async function changeAdminPassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
  const check = await verifyPassword(currentPassword);
  if (!check.valid) {
    return { success: false, error: "Current security code is incorrect." };
  }
  if (!newPassword || newPassword.length < 6) {
    return { success: false, error: "New security code must be at least 6 characters long." };
  }
  const newHash = await hashPassword(newPassword);
  localStorage.setItem(CUSTOM_HASH_KEY, newHash);
  return { success: true };
}

export function resetPasswordToDefault(): void {
  localStorage.removeItem(CUSTOM_HASH_KEY);
}

// ─── Two-Stage Secret Shortcut Combo ─────────────────────────────────────────
// Stage 1: Ctrl+Shift+A arms a 10-second window.
// Stage 2: Clicking the Trademark sign within 10s navigates to the secret vault URL.

let secretArmTimeout: ReturnType<typeof setTimeout> | null = null;
let armedUntilTimestamp = 0;

export function armSecretAdminShortcut(durationMs = 10000): void {
  if (typeof window === "undefined") return;
  armedUntilTimestamp = Date.now() + durationMs;

  if (secretArmTimeout) clearTimeout(secretArmTimeout);
  secretArmTimeout = setTimeout(() => {
    armedUntilTimestamp = 0;
    window.dispatchEvent(new CustomEvent("amrit-vault-disarmed"));
  }, durationMs);

  window.dispatchEvent(new CustomEvent("amrit-vault-armed", { detail: { durationMs, expiresAt: armedUntilTimestamp } }));
}

export function isSecretAdminArmed(): boolean {
  return Date.now() < armedUntilTimestamp;
}

export function getSecretAdminRemainingSeconds(): number {
  if (!isSecretAdminArmed()) return 0;
  return Math.max(0, Math.ceil((armedUntilTimestamp - Date.now()) / 1000));
}

export function handleTrademarkSecretTrigger(): boolean {
  if (typeof window === "undefined") return false;
  if (isSecretAdminArmed()) {
    // Stage 2 success! Redirect to secret vault
    armedUntilTimestamp = 0;
    if (secretArmTimeout) clearTimeout(secretArmTimeout);
    window.location.href = SECRET_ADMIN_PATH;
    return true;
  }
  return false;
}
