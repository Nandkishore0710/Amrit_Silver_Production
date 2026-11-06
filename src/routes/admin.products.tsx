import { createFileRoute } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import { useState } from "react";
import type { Product, Category } from "@/data/products";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  RotateCcw,
  X,
  Save,
  Image as ImageIcon,
  ChevronDown,
  Upload,
} from "lucide-react";

export const Route = createFileRoute("/admin/products")({
  component: AdminProducts,
});

type ModalMode = "closed" | "add" | "edit";

interface ProductForm {
  name: string;
  device: string;
  category: Category;
  price: string;
  blurb: string;
  imageUrls: string; // comma-separated URLs
}

const emptyForm: ProductForm = {
  name: "",
  device: "iPhone 16 Pro Max",
  category: "Deities",
  price: "₹5,999",
  blurb: "",
  imageUrls: "",
};

function AdminProducts() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetAllProducts,
    categories,
  } = useAdmin();

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<Category | "All">("All");
  const [modalMode, setModalMode] = useState<ModalMode>("closed");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [resetConfirm, setResetConfirm] = useState(false);

  // Filter & search
  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.device.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "All" || p.category === filterCat;
    return matchSearch && matchCat;
  });

  // Open add modal
  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setModalMode("add");
  };

  // Open edit modal
  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      device: p.device,
      category: p.category,
      price: p.price,
      blurb: p.blurb,
      imageUrls: p.images.join(", "),
    });
    setEditingId(p.id);
    setModalMode("edit");
  };

  // Save
  const handleSave = () => {
    const images = form.imageUrls
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean);

    if (modalMode === "add") {
      addProduct({
        name: form.name,
        device: form.device,
        category: form.category,
        price: form.price,
        img: images[0] || "",
        images: images,
        blurb: form.blurb,
      });
    } else if (modalMode === "edit" && editingId) {
      updateProduct(editingId, {
        name: form.name,
        device: form.device,
        category: form.category,
        price: form.price,
        img: images[0] || "",
        images: images,
        blurb: form.blurb,
      });
    }
    setModalMode("closed");
  };

  // Delete
  const confirmDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  // Image Upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          setForm((prev) => {
            const currentList = prev.imageUrls
              ? prev.imageUrls.split(",").map((s) => s.trim()).filter(Boolean)
              : [];
            return {
              ...prev,
              imageUrls: [...currentList, dataUrl].join(", "),
            };
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImageAt = (index: number) => {
    const currentList = form.imageUrls
      ? form.imageUrls.split(",").map((s) => s.trim()).filter(Boolean)
      : [];
    const updated = currentList.filter((_, i) => i !== index);
    setForm((prev) => ({ ...prev, imageUrls: updated.join(", ") }));
  };

  // Reset
  const confirmReset = () => {
    resetAllProducts();
    setResetConfirm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-foreground">Products</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {products.length} products · {filtered.length} shown
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setResetConfirm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
          >
            <RotateCcw size={16} />
            Reset All
          </button>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            <Plus size={16} />
            Add Product
          </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, ID, or device..."
            className="w-full pl-10 pr-4 py-2.5 rounded-md bg-card border border-border/60 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <div className="relative">
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value as Category | "All")}
            className="appearance-none pl-4 pr-10 py-2.5 rounded-md bg-card border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer"
          >
            <option value="All">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>
      </div>

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-card rounded-lg border border-border/60 overflow-hidden group"
          >
            {/* Image */}
            <div className="aspect-square bg-secondary/30 relative overflow-hidden">
              {p.img ? (
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon size={40} className="text-muted-foreground/40" />
                </div>
              )}
              {/* Hover actions */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => openEdit(p)}
                  className="p-2 rounded-full bg-card/90 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  title="Edit"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => setDeleteConfirm(p.id)}
                  className="p-2 rounded-full bg-card/90 text-foreground hover:bg-destructive hover:text-foreground transition-colors"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="p-4 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">
                  {p.id}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-secondary text-secondary-foreground">
                  {p.category}
                </span>
              </div>
              <h3 className="font-display text-lg text-foreground truncate">
                {p.name}
              </h3>
              <p className="text-xs text-muted-foreground">{p.device}</p>
              <p className="text-sm text-accent font-medium">{p.price}</p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Package size={48} className="mx-auto text-muted-foreground/40 mb-4" />
          <p className="text-muted-foreground">No products found.</p>
        </div>
      )}

      {/* ─── Add/Edit Modal ─────────────────────────────────────────────── */}
      {modalMode !== "closed" && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setModalMode("closed")}
          />
          <div className="relative w-full max-w-lg bg-card rounded-lg border border-border/60 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-card border-b border-border/60 px-6 py-4 flex items-center justify-between">
              <h3 className="font-display text-xl text-foreground">
                {modalMode === "add" ? "Add Product" : "Edit Product"}
              </h3>
              <button
                onClick={() => setModalMode("closed")}
                className="p-1 rounded hover:bg-secondary/50 text-muted-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Product Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="e.g. Mahadev Trishul"
                />
              </div>

              {/* Device */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Device
                </label>
                <input
                  type="text"
                  value={form.device}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, device: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="e.g. iPhone 16 Pro Max"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      category: e.target.value as Category,
                    }))
                  }
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Price
                </label>
                <input
                  type="text"
                  value={form.price}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, price: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="e.g. ₹5,999"
                />
              </div>

              {/* Blurb */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Description
                </label>
                <textarea
                  value={form.blurb}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, blurb: e.target.value }))
                  }
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                  placeholder="Brief description of the product..."
                />
              </div>

              {/* Image URLs */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Image URLs (comma separated)
                </label>
                <textarea
                  value={form.imageUrls}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, imageUrls: e.target.value }))
                  }
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-md bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none font-mono text-xs"
                  placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Paste image URLs separated by commas. First image is the
                  thumbnail.
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 bg-card border-t border-border/60 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setModalMode("closed")}
                className="px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!form.name.trim()}
                className="flex items-center gap-2 px-5 py-2 rounded-md text-sm bg-accent text-accent-foreground hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={16} />
                {modalMode === "add" ? "Add Product" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Delete Confirm ─────────────────────────────────────────────── */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setDeleteConfirm(null)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-lg border border-border/60 p-6 space-y-4">
            <h3 className="font-display text-xl text-foreground">
              Delete Product?
            </h3>
            <p className="text-sm text-muted-foreground">
              This will remove{" "}
              <strong>
                {products.find((p) => p.id === deleteConfirm)?.name}
              </strong>{" "}
              from the store. This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => confirmDelete(deleteConfirm)}
                className="px-4 py-2 rounded-md text-sm bg-destructive text-foreground hover:bg-destructive/90 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Reset Confirm ──────────────────────────────────────────────── */}
      {resetConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setResetConfirm(false)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-lg border border-border/60 p-6 space-y-4">
            <h3 className="font-display text-xl text-foreground">
              Reset All Products?
            </h3>
            <p className="text-sm text-muted-foreground">
              This will restore all products to their original state from the
              codebase. Any products you added or changes you made will be lost.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setResetConfirm(false)}
                className="px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReset}
                className="px-4 py-2 rounded-md text-sm bg-destructive text-foreground hover:bg-destructive/90 transition-colors"
              >
                Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

