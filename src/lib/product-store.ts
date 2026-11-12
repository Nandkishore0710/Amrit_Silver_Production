/**
 * Product Store — localStorage-backed CRUD for products and categories.
 * Initializes from the static products.ts data on first use.
 * Seamless fallback to static data if running during SSR or on clean browser.
 */

import { products as staticProducts, type Product, type Category } from "@/data/products";

const PRODUCTS_KEY = "amrit-admin-products";
const INIT_FLAG_KEY = "amrit-admin-products-initialized";
const CATEGORIES_KEY = "amrit-admin-categories";

export type { Product, Category };

export const DEFAULT_CATEGORIES: string[] = [
  "Deities",
  "Spirit Animals",
  "Monograms",
  "Patterns",
  "Embroidery",
];

// In-memory cache for ultra-fast, quota-safe retrieval
let inMemoryProductsCache: Product[] | null = null;
let inMemoryCategoriesCache: string[] | null = null;

// Lightweight IndexedDB helper for limitless offline and quota-safe storage
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      return reject(new Error("IndexedDB not supported"));
    }
    const req = window.indexedDB.open("amrit_silver_store_v2", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("store")) {
        db.createObjectStore("store");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function saveToIndexedDB(key: string, value: unknown): void {
  openDB()
    .then((db) => {
      const tx = db.transaction("store", "readwrite");
      tx.objectStore("store").put(value, key);
    })
    .catch(() => {});
}

// ─── Categories ──────────────────────────────────────────────────────────────
export function loadCategories(): string[] {
  if (typeof window === "undefined") return [...DEFAULT_CATEGORIES];
  if (inMemoryCategoriesCache && inMemoryCategoriesCache.length > 0) {
    return inMemoryCategoriesCache;
  }
  try {
    const stored = localStorage.getItem(CATEGORIES_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        inMemoryCategoriesCache = parsed;
        return parsed;
      }
    }
  } catch {}
  inMemoryCategoriesCache = [...DEFAULT_CATEGORIES];
  return inMemoryCategoriesCache;
}

export function saveCategories(categories: string[]): void {
  if (typeof window === "undefined") return;
  inMemoryCategoriesCache = categories;
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  } catch (err) {
    console.warn("Storage quota limit reached when saving categories; backing up to IndexedDB.", err);
    saveToIndexedDB("categories", categories);
  }

  // Cross-device sync to /api/config
  fetch("/api/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ categories }),
  }).catch(() => {});

  window.dispatchEvent(new CustomEvent("amrit-categories-change", { detail: categories }));
}

export function addCategoryToStore(current: string[], newCat: string): string[] {
  const trimmed = newCat.trim();
  if (!trimmed || current.includes(trimmed)) return current;
  const updated = [...current, trimmed];
  saveCategories(updated);
  return updated;
}

export function deleteCategoryFromStore(current: string[], catToDelete: string): string[] {
  const updated = current.filter((c) => c !== catToDelete);
  saveCategories(updated);
  return updated;
}

export const ALL_CATEGORIES = DEFAULT_CATEGORIES;

// ─── Products ────────────────────────────────────────────────────────────────
export function loadProducts(fallback: Product[] = staticProducts): Product[] {
  if (typeof window === "undefined") return [...fallback];
  if (inMemoryProductsCache && inMemoryProductsCache.length > 0) {
    return inMemoryProductsCache;
  }
  try {
    const initialized = localStorage.getItem(INIT_FLAG_KEY);
    if (!initialized) {
      saveProducts(fallback);
      localStorage.setItem(INIT_FLAG_KEY, "true");
      inMemoryProductsCache = [...fallback];
      return inMemoryProductsCache;
    }
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Product[];
      let updated = false;
      const merged = parsed.map((p) => {
        const fallbackMatch = fallback.find((f) => f.id === p.id);
        if (!p.originalPrice || !p.originalPrice.trim()) {
          updated = true;
          return {
            ...p,
            originalPrice: fallbackMatch?.originalPrice || "₹7,999",
          };
        }
        return p;
      });
      if (updated) {
        try {
          localStorage.setItem(PRODUCTS_KEY, JSON.stringify(merged));
        } catch {}
      }
      inMemoryProductsCache = merged;
      return merged;
    }
  } catch (err) {
    console.warn("Failed reading products from localStorage; falling back to memory/defaults", err);
  }
  inMemoryProductsCache = [...fallback];
  return inMemoryProductsCache;
}

export function getLiveProducts(): Product[] {
  return loadProducts(staticProducts);
}

export function getLiveProductById(id: string): Product | undefined {
  const all = getLiveProducts();
  return all.find((p) => p.id === id);
}

export function saveProducts(products: Product[]): void {
  if (typeof window === "undefined") return;
  inMemoryProductsCache = products;
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  } catch (err) {
    console.warn("Storage quota limit reached when saving products; backing up to IndexedDB.", err);
    saveToIndexedDB("products", products);
  }

  // Cross-device sync to /api/config
  fetch("/api/config", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ products }),
  }).catch(() => {});

  window.dispatchEvent(new CustomEvent("amrit-products-change", { detail: products }));
}

export function addProduct(products: Product[], product: Product): Product[] {
  const updated = [...products, product];
  saveProducts(updated);
  return updated;
}

export function updateProduct(products: Product[], productId: string, updates: Partial<Product>): Product[] {
  const updated = products.map((p) =>
    p.id === productId ? { ...p, ...updates } : p
  );
  saveProducts(updated);
  return updated;
}

export function deleteProduct(products: Product[], productId: string): Product[] {
  const updated = products.filter((p) => p.id !== productId);
  saveProducts(updated);
  return updated;
}

export function resetProducts(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PRODUCTS_KEY);
  localStorage.removeItem(INIT_FLAG_KEY);
  localStorage.removeItem(CATEGORIES_KEY);
}

export function generateProductId(products: Product[]): string {
  const maxNum = products.reduce((max, p) => {
    const match = p.id.match(/AS-(\d+)/);
    return match ? Math.max(max, parseInt(match[1], 10)) : max;
  }, 0);
  return `AS-${String(maxNum + 1).padStart(2, "0")}`;
}
