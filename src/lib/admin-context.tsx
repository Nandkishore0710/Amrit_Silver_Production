/**
 * Admin Context — provides product CRUD, categories, festive mode, and theme management to the admin panel.
 */
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { products as staticProducts } from "@/data/products";
import type { Product, Category } from "@/data/products";
import {
  loadProducts,
  saveProducts,
  addProduct as addProd,
  updateProduct as updateProd,
  deleteProduct as deleteProd,
  resetProducts,
  generateProductId,
  loadCategories,
  addCategoryToStore,
  deleteCategoryFromStore,
  DEFAULT_CATEGORIES,
} from "@/lib/product-store";
import { isDiwaliActive, setDiwaliActive } from "@/lib/festive-store";
import {
  type ThemeColors,
  type ThemePreset,
  DEFAULT_THEME,
  PREMADE_THEMES,
  loadTheme,
  saveTheme,
  resetTheme,
  applyThemeToDOM,
  loadCustomThemes,
  saveCustomThemes,
} from "@/lib/theme-store";

interface AdminContextValue {
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetAllProducts: () => void;
  generateId: () => string;
  categories: string[];
  addCategory: (name: string) => void;
  deleteCategory: (name: string) => void;

  // Festive Mode
  diwaliActive: boolean;
  toggleDiwali: (active: boolean) => void;

  // Theme
  currentTheme: ThemeColors;
  setColor: (key: keyof ThemeColors, value: string) => void;
  applyPreset: (preset: ThemePreset) => void;
  resetToDefault: () => void;
  premadeThemes: ThemePreset[];
  customThemes: ThemePreset[];
  saveCurrentAsCustom: (name: string, description: string) => void;
  deleteCustomTheme: (id: string) => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  // ─── Products ────────────────────────────────────────────────────────
  const [products, setProducts] = useState<Product[]>(() =>
    loadProducts(staticProducts)
  );

  const addProduct = useCallback(
    (product: Omit<Product, "id">) => {
      const id = generateProductId(products);
      const full: Product = { ...product, id } as Product;
      setProducts((prev) => addProd(prev, full));
    },
    [products]
  );

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts((prev) => updateProd(prev, id, updates));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => deleteProd(prev, id));
  }, []);

  const resetAllProducts = useCallback(() => {
    resetProducts();
    setProducts([...staticProducts]);
  }, []);

  const generateId = useCallback(() => generateProductId(products), [products]);

  // ─── Categories ──────────────────────────────────────────────────────
  const [categories, setCategories] = useState<string[]>(loadCategories);

  const addCategory = useCallback((name: string) => {
    setCategories((prev) => addCategoryToStore(prev, name));
  }, []);

  const deleteCategory = useCallback((name: string) => {
    setCategories((prev) => deleteCategoryFromStore(prev, name));
  }, []);

  // ─── Festive Season ──────────────────────────────────────────────────
  const [diwaliActive, setDiwaliActiveState] = useState<boolean>(isDiwaliActive);

  const toggleDiwali = useCallback((active: boolean) => {
    setDiwaliActiveState(active);
    setDiwaliActive(active);
  }, []);

  // ─── Theme ───────────────────────────────────────────────────────────
  const [currentTheme, setCurrentTheme] = useState<ThemeColors>(loadTheme);
  const [customThemes, setCustomThemes] = useState<ThemePreset[]>(loadCustomThemes);

  useEffect(() => {
    applyThemeToDOM(currentTheme);
  }, [currentTheme]);

  const setColor = useCallback((key: keyof ThemeColors, value: string) => {
    setCurrentTheme((prev) => {
      const next = { ...prev, [key]: value };
      saveTheme(next);
      applyThemeToDOM(next);
      return next;
    });
  }, []);

  const applyPreset = useCallback((preset: ThemePreset) => {
    const next = { ...preset.colors };
    setCurrentTheme(next);
    saveTheme(next);
    applyThemeToDOM(next);
  }, []);

  const resetToDefault = useCallback(() => {
    const next = resetTheme();
    setCurrentTheme(next);
    applyThemeToDOM(next);
  }, []);

  const saveCurrentAsCustom = useCallback(
    (name: string, description: string) => {
      const id = `custom-${Date.now()}`;
      const newPreset: ThemePreset = {
        id,
        name,
        description,
        colors: { ...currentTheme },
      };
      setCustomThemes((prev) => {
        const updated = [...prev, newPreset];
        saveCustomThemes(updated);
        return updated;
      });
    },
    [currentTheme]
  );

  const deleteCustomTheme = useCallback((id: string) => {
    setCustomThemes((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      saveCustomThemes(updated);
      return updated;
    });
  }, []);

  return (
    <AdminContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetAllProducts,
        generateId,
        categories,
        addCategory,
        deleteCategory,
        diwaliActive,
        toggleDiwali,
        currentTheme,
        setColor,
        applyPreset,
        resetToDefault,
        premadeThemes: PREMADE_THEMES,
        customThemes,
        saveCurrentAsCustom,
        deleteCustomTheme,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used inside <AdminProvider>");
  return ctx;
}
