/**
 * Product Store — localStorage-backed CRUD for products.
 * Initializes from the static products.ts data on first use.
 * Seamless fallback to static data if running during SSR or on clean browser.
 */

import { products as staticProducts, type Product, type Category } from "@/data/products";

const PRODUCTS_KEY = "amrit-admin-products";
const INIT_FLAG_KEY = "amrit-admin-products-initialized";

export type { Product, Category };

export function loadProducts(fallback: Product[] = staticProducts): Product[] {
  if (typeof window === "undefined") return [...fallback];
  try {
    const initialized = localStorage.getItem(INIT_FLAG_KEY);
    if (!initialized) {
      saveProducts(fallback);
      localStorage.setItem(INIT_FLAG_KEY, "true");
      return [...fallback];
    }
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (stored) return JSON.parse(stored) as Product[];
  } catch {}
  return [...fallback];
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
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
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
}

export function generateProductId(products: Product[]): string {
  const maxNum = products.reduce((max, p) => {
    const match = p.id.match(/AS-(\d+)/);
    return match ? Math.max(max, parseInt(match[1], 10)) : max;
  }, 0);
  return `AS-${String(maxNum + 1).padStart(2, "0")}`;
}

export const ALL_CATEGORIES: Category[] = [
  "Deities",
  "Spirit Animals",
  "Monograms",
  "Patterns",
  "Embroidery",
];
