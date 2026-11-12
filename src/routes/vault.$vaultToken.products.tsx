import { createFileRoute } from "@tanstack/react-router";
import { useAdmin } from "@/lib/admin-context";
import { useState } from "react";
import type { Product, Category } from "@/data/products";
import { toast } from "sonner";
import { compressImageFile, compressBase64IfNeeded } from "@/lib/image-compress";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  RotateCcw,
  X,
  Check,
  Save,
  Image as ImageIcon,
  ChevronDown,
  Upload,
  FolderPlus,
  Tag,
  Package,
  Loader2,
} from "lucide-react";

export const Route = createFileRoute("/vault/$vaultToken/products")({
  component: AdminProducts,
});

type ModalMode = "closed" | "add" | "edit";

interface ProductForm {
  name: string;
  device: string;
  category: string;
  price: string;
  originalPrice: string;
  blurb: string;
  frontImage: string;
  leftImage: string;
  rightImage: string;
  topImage: string;
}

const emptyForm: ProductForm = {
  name: "",
  device: "iPhone 16 Pro Max",
  category: "Deities",
  price: "₹5,999",
  originalPrice: "₹7,999",
  blurb: "",
  frontImage: "",
  leftImage: "",
  rightImage: "",
  topImage: "",
};

const IMAGE_SLOTS = [
  {
    key: "frontImage" as const,
    label: "1. Front View",
    shortName: "Front View",
    tag: "Cover / Showcase",
    hint: "Main front cover seen in catalog & cards",
  },
  {
    key: "leftImage" as const,
    label: "2. Left View",
    shortName: "Left View",
    tag: "Left Edge Profile",
    hint: "Left angle showing side bezel and depth",
  },
  {
    key: "rightImage" as const,
    label: "3. Right View",
    shortName: "Right View",
    tag: "Right Angle Profile",
    hint: "Right perspective showing hand engravings",
  },
  {
    key: "topImage" as const,
    label: "4. Top View",
    shortName: "Top View",
    tag: "Top / Crest & Detail",
    hint: "Top angle showing camera ring & crown detail",
  },
] as const;

function AdminProducts() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetAllProducts,
    categories,
    addCategory,
    deleteCategory,
  } = useAdmin();

  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<string>("All");
  const [modalMode, setModalMode] = useState<ModalMode>("closed");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Category Management Modal state
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [newCatInput, setNewCatInput] = useState("");
  const [inlineCatInput, setInlineCatInput] = useState("");
  const [showInlineCat, setShowInlineCat] = useState(false);

  // Filter & search (Defensive & Crash-Proof)
  const safeProducts = Array.isArray(products)
    ? products.filter((p): p is Product => Boolean(p && typeof p === "object"))
    : [];

  const filtered = safeProducts.filter((p) => {
    const pName = (p.name || "").toLowerCase();
    const pId = (p.id || "").toLowerCase();
    const pDevice = (p.device || "").toLowerCase();
    const q = (search || "").toLowerCase().trim();
    const matchSearch =
      !q ||
      pName.includes(q) ||
      pId.includes(q) ||
      pDevice.includes(q);
    const matchCat = filterCat === "All" || p.category === filterCat;
    return matchSearch && matchCat;
  });

  // Open add modal
  const openAdd = () => {
    setForm({
      ...emptyForm,
      category: categories[0] || "Deities",
      frontImage: "",
      leftImage: "",
      rightImage: "",
      topImage: "",
    });
    setEditingId(null);
    setShowInlineCat(false);
    setInlineCatInput("");
    setModalMode("add");
  };

  // Open edit modal
  const openEdit = (p: Product) => {
    const [front = "", left = "", right = "", top = ""] = p.images || [];
    setForm({
      name: p.name,
      device: p.device,
      category: p.category,
      price: p.price,
      originalPrice: p.originalPrice || "",
      blurb: p.blurb,
      frontImage: front || p.img || "",
      leftImage: left,
      rightImage: right,
      topImage: top,
    });
    setEditingId(p.id);
    setShowInlineCat(false);
    setInlineCatInput("");
    setModalMode("edit");
  };

  // Save Product (Quota-Safe & Bulletproof)
  const handleSave = async () => {
    if (!form.name.trim()) {
      toast.error("Please enter a product name");
      return;
    }

    setIsSaving(true);
    try {
      // 1. Resolve Category
      let productCategory = form.category.trim();
      if (showInlineCat && inlineCatInput.trim()) {
        productCategory = inlineCatInput.trim();
      }
      if (!productCategory) {
        productCategory = categories[0] || "Deities";
      }

      // Ensure category is registered in store
      if (!categories.includes(productCategory)) {
        addCategory(productCategory);
      }

      // 2. Safely compress any large pasted base64 data URIs
      const [frontComp, leftComp, rightComp, topComp] = await Promise.all([
        compressBase64IfNeeded(form.frontImage.trim()),
        compressBase64IfNeeded(form.leftImage.trim()),
        compressBase64IfNeeded(form.rightImage.trim()),
        compressBase64IfNeeded(form.topImage.trim()),
      ]);

      const rawImages = [frontComp, leftComp, rightComp, topComp];
      const images = rawImages.filter(Boolean);
      const coverImage = frontComp || images[0] || "";

      if (images.length === 0) {
        toast.error("Please provide at least a Front View image");
        setIsSaving(false);
        return;
      }

      if (modalMode === "add") {
        addProduct({
          name: form.name.trim(),
          device: form.device,
          category: productCategory as Category,
          price: form.price.trim() || "₹5,999",
          originalPrice: form.originalPrice?.trim() || undefined,
          img: coverImage,
          images: images.length > 0 ? images : [coverImage],
          blurb: form.blurb.trim(),
        });
        toast.success(`"${form.name.trim()}" created successfully in "${productCategory}"!`);
      } else if (modalMode === "edit" && editingId) {
        updateProduct(editingId, {
          name: form.name.trim(),
          device: form.device,
          category: productCategory as Category,
          price: form.price.trim() || "₹5,999",
          originalPrice: form.originalPrice?.trim() || undefined,
          img: coverImage,
          images: images.length > 0 ? images : [coverImage],
          blurb: form.blurb.trim(),
        });
        toast.success(`"${form.name.trim()}" updated successfully!`);
      }
      setModalMode("closed");
    } catch (err: unknown) {
      console.error("Save Product Error:", err);
      const errorMsg = err instanceof Error ? err.message : "Failed to save product";
      toast.error(`Error saving product: ${errorMsg}`);
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Product
  const confirmDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
    toast.success("Product deleted");
  };

  // Reset all
  const confirmReset = () => {
    resetAllProducts();
    setResetConfirm(false);
    toast.success("Catalog reset to factory default");
  };

  // Single Slot File upload handler with auto-compression (<100KB)
  const handleSingleSlotUpload = async (
    key: "frontImage" | "leftImage" | "rightImage" | "topImage",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingSlot(key);
    try {
      const optimizedDataUrl = await compressImageFile(file, 1200, 0.82);
      setForm((prev) => ({ ...prev, [key]: optimizedDataUrl }));
      toast.success(`${IMAGE_SLOTS.find(s => s.key === key)?.shortName || "Angle"} optimized & attached`);
    } catch (err) {
      console.error("Image upload error:", err);
      toast.error("Failed to process image");
    } finally {
      setUploadingSlot(null);
      e.target.value = "";
    }
  };

  // Batch upload 4 angles at once with auto-compression (auto-assigns: 1st Front, 2nd Left, 3rd Right, 4th Top)
  const handleBatchUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingSlot("batch");
    const fileArray = Array.from(files).slice(0, 4);
    const keys: Array<"frontImage" | "leftImage" | "rightImage" | "topImage"> = [
      "frontImage",
      "leftImage",
      "rightImage",
      "topImage",
    ];

    try {
      const results = await Promise.all(
        fileArray.map((file) => compressImageFile(file, 1200, 0.82))
      );

      setForm((prev) => {
        const next = { ...prev };
        results.forEach((dataUrl, idx) => {
          const k = keys[idx];
          if (k) next[k] = dataUrl;
        });
        return next;
      });

      toast.success(`Assigned & compressed ${results.length} angle(s)`);
    } catch (err) {
      console.error("Batch upload error:", err);
      toast.error("Failed to process batch photos");
    } finally {
      setUploadingSlot(null);
      e.target.value = "";
    }
  };

  // Add Category from modal
  const handleAddCategoryModal = () => {
    const trimmed = newCatInput.trim();
    if (!trimmed) return;
    addCategory(trimmed);
    setNewCatInput("");
    toast.success(`Category "${trimmed}" created`);
  };

  // Add Category inline from product modal
  const handleAddCategoryInline = () => {
    const trimmed = inlineCatInput.trim();
    if (!trimmed) return;
    addCategory(trimmed);
    setForm((prev) => ({ ...prev, category: trimmed }));
    setInlineCatInput("");
    setShowInlineCat(false);
    toast.success(`Category "${trimmed}" added and selected`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-foreground">Products & Categories</h2>
          <p className="text-muted-foreground text-sm mt-1">
            {products.length} products · {categories.length} categories · {filtered.length} shown
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCatModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
          >
            <Tag size={16} />
            Manage Categories
          </button>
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
            onChange={(e) => setFilterCat(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 rounded-md bg-card border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer"
          >
            <option value="All">All Categories ({categories.length})</option>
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

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group relative bg-card rounded-xl border border-border/60 overflow-hidden hover:border-accent/60 transition-all hover:shadow-lg flex flex-col"
          >
            {/* Image */}
            <div className="relative aspect-[4/5] bg-background/50 overflow-hidden flex items-center justify-center">
              {p.img ? (
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <ImageIcon size={32} />
                  <span className="text-xs">No image</span>
                </div>
              )}
              <span className="absolute top-2 left-2 text-[10px] tracking-widest uppercase bg-background/80 backdrop-blur-sm px-2 py-0.5 rounded font-mono text-muted-foreground">
                {p.id}
              </span>
              <span className="absolute top-2 right-2 text-[10px] tracking-wider uppercase bg-accent/20 text-accent backdrop-blur-sm px-2 py-0.5 rounded font-mono">
                {p.category}
              </span>

              {/* Actions Overlay */}
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => openEdit(p)}
                  className="p-2.5 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-colors shadow-md"
                  title="Edit product"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={() => setDeleteConfirm(p.id)}
                  className="p-2.5 rounded-full bg-destructive text-foreground hover:bg-destructive/90 transition-colors shadow-md"
                  title="Delete product"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg text-foreground truncate">
                  {p.name}
                </h3>
                <p className="text-xs text-muted-foreground">{p.device}</p>
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                {p.originalPrice && (
                  <span className="text-xs line-through text-muted-foreground/60 font-mono">
                    {p.originalPrice}
                  </span>
                )}
                <span className="text-sm text-accent font-medium">{p.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <Package size={48} className="mx-auto text-muted-foreground/40 mb-4" />
          <p className="text-muted-foreground">No products found in this category.</p>
        </div>
      )}

      {/* ─── Manage Categories Modal ─────────────────────────────────────── */}
      {catModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setCatModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-card rounded-2xl border border-border/80 shadow-2xl overflow-hidden">
            <div className="bg-card border-b border-border/60 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tag size={18} className="text-accent" />
                <h3 className="font-display text-xl text-foreground">
                  Manage Categories
                </h3>
              </div>
              <button
                onClick={() => setCatModalOpen(false)}
                className="p-1 rounded hover:bg-secondary/50 text-muted-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Add New Category Input */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Create New Category
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCatInput}
                    onChange={(e) => setNewCatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddCategoryModal()}
                    placeholder="e.g. Rudraksha, Pendants, Rings..."
                    className="flex-1 px-4 py-2.5 rounded-lg bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  />
                  <button
                    onClick={handleAddCategoryModal}
                    disabled={!newCatInput.trim()}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent text-accent-foreground font-medium text-xs uppercase tracking-wider hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>

              {/* Category List */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Existing Categories ({categories.length})
                </label>
                <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                  {categories.map((c) => {
                    const count = products.filter((p) => p.category === c).length;
                    return (
                      <div
                        key={c}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-background/60 border border-border/50 text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-foreground font-medium">{c}</span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                            {count} {count === 1 ? "item" : "items"}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            if (categories.length <= 1) {
                              alert("You must keep at least one category.");
                              return;
                            }
                            if (count > 0 && !confirm(`This category has ${count} product(s). Are you sure you want to delete it?`)) {
                              return;
                            }
                            deleteCategory(c);
                          }}
                          className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          title={`Delete ${c}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="bg-card border-t border-border/60 px-6 py-3 flex justify-end">
              <button
                onClick={() => setCatModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium uppercase tracking-wider bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Add/Edit Product Modal ─────────────────────────────────────── */}
      {modalMode !== "closed" && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setModalMode("closed")}
          />
          <div className="relative w-full max-w-lg bg-card rounded-2xl border border-border/70 shadow-2xl max-h-[90vh] overflow-y-auto">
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
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="e.g. Mahadev Trishul"
                />
              </div>

              {/* Device */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Device / Model
                </label>
                <input
                  type="text"
                  value={form.device}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, device: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="e.g. iPhone 16 Pro Max, Samsung S24 Ultra"
                />
              </div>

              {/* Category with Inline New Category option */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Category
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowInlineCat(!showInlineCat)}
                    className="text-xs text-accent hover:underline flex items-center gap-1"
                  >
                    <FolderPlus size={13} />
                    {showInlineCat ? "Pick Existing" : "+ New Category"}
                  </button>
                </div>

                {showInlineCat ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inlineCatInput}
                      onChange={(e) => {
                        setInlineCatInput(e.target.value);
                        setForm((f) => ({ ...f, category: e.target.value }));
                      }}
                      onKeyDown={(e) => e.key === "Enter" && handleAddCategoryInline()}
                      placeholder="Type new category..."
                      className="flex-1 px-4 py-2.5 rounded-lg bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                    <button
                      type="button"
                      onClick={handleAddCategoryInline}
                      disabled={!inlineCatInput.trim()}
                      className="px-3 py-2 rounded-lg bg-accent text-accent-foreground text-xs uppercase tracking-wider font-medium hover:bg-accent/90"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        category: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Dual Price: Discounted Selling Price & Original Cut Price */}
              <div className="p-4 rounded-xl bg-background/60 border border-border/80 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground flex items-center gap-1.5">
                    <Tag size={13} className="text-accent" />
                    Festive Pricing & Discount
                  </label>
                  <span className="text-[10px] text-accent font-medium px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20">
                    Dual Price Enabled
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-muted-foreground mb-1 font-medium">
                      Selling Price (Discounted) <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.price}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, price: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-accent"
                      placeholder="e.g. ₹5,999"
                      required
                    />
                    <span className="text-[10px] text-muted-foreground mt-1 block">
                      Active price customer pays
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-muted-foreground mb-1 font-medium">
                      Original Price / MRP (Cut)
                    </label>
                    <input
                      type="text"
                      value={form.originalPrice}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, originalPrice: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg bg-background border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-accent font-mono"
                      placeholder="e.g. ₹7,999"
                    />
                    <span className="text-[10px] text-muted-foreground mt-1 block">
                      Shown with strikethrough cut beside selling price
                    </span>
                  </div>
                </div>

                {/* Live Preview right inside modal */}
                <div className="flex items-center gap-2 pt-2 border-t border-border/40 text-xs">
                  <span className="text-muted-foreground text-[11px]">Storefront Preview:</span>
                  {form.originalPrice && form.originalPrice.trim() !== "" ? (
                    <div className="flex items-baseline gap-2">
                      <span className="line-through text-muted-foreground/75 font-sans decoration-[#FFB800] decoration-[1.5px]">
                        {form.originalPrice}
                      </span>
                      <span className="font-display font-semibold text-accent text-base">
                        {form.price || "₹0"}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-accent bg-accent/15 px-2 py-0.5 rounded-full font-medium">
                        Cut price active
                      </span>
                    </div>
                  ) : (
                    <span className="font-display font-semibold text-accent text-base">
                      {form.price || "₹0"}
                    </span>
                  )}
                </div>
              </div>

              {/* Blurb */}
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Artisan Description
                </label>
                <textarea
                  value={form.blurb}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, blurb: e.target.value }))
                  }
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-border/60 text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                  placeholder="Handcrafted sterling silver cover with bespoke details..."
                />
              </div>

              {/* ─── 4 Dedicated Angle Image Slots (Front, Left, Right, Top) ─── */}
              <div className="space-y-4 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/40 pb-2.5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-foreground font-medium">
                      Product Angles & Gallery (4 Dedicated Views)
                    </label>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      Upload or paste URLs for Front, Left, Right, and Top views so every angle is clear.
                    </p>
                  </div>

                  {/* Batch Upload All 4 Button */}
                  <label className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-accent/40 bg-accent/10 hover:bg-accent/20 text-accent text-xs font-medium cursor-pointer transition-colors self-start sm:self-auto shrink-0 shadow-sm ${uploadingSlot === "batch" ? "opacity-60 pointer-events-none" : ""}`}>
                    {uploadingSlot === "batch" ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        <span>Optimizing 4 Angles...</span>
                      </>
                    ) : (
                      <>
                        <Upload size={13} />
                        <span>Auto-Assign 4 Angles</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleBatchUpload}
                      disabled={uploadingSlot !== null}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {IMAGE_SLOTS.map((slot) => {
                    const currentVal = form[slot.key];
                    const hasImage = Boolean(currentVal && currentVal.trim());
                    const isThisSlotUploading = uploadingSlot === slot.key || uploadingSlot === "batch";

                    return (
                      <div
                        key={slot.key}
                        className={`rounded-xl border p-3.5 space-y-3 transition-all ${
                          hasImage
                            ? "bg-background/80 border-accent/40 shadow-sm"
                            : "bg-background/40 border-border/70 hover:border-border"
                        }`}
                      >
                        {/* Slot Header */}
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-foreground font-sans">
                                {slot.label}
                              </span>
                              <span className="text-[10px] text-muted-foreground/80 font-mono">
                                ({slot.tag})
                              </span>
                            </div>
                            <p className="text-[10px] text-muted-foreground line-clamp-1">
                              {slot.hint}
                            </p>
                          </div>

                          {isThisSlotUploading ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-accent shrink-0">
                              <Loader2 size={10} className="animate-spin" /> Compressing...
                            </span>
                          ) : hasImage ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                              <Check size={10} /> Ready
                            </span>
                          ) : slot.key === "frontImage" ? (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30 shrink-0">
                              Cover
                            </span>
                          ) : (
                            <span className="text-[10px] text-muted-foreground/60 font-mono shrink-0">
                              Optional
                            </span>
                          )}
                        </div>

                        {/* Slot Preview or Drop-zone */}
                        {isThisSlotUploading ? (
                          <div className="aspect-[4/3] rounded-lg border border-border/60 bg-background/60 flex flex-col items-center justify-center gap-2 text-center">
                            <Loader2 size={24} className="animate-spin text-accent" />
                            <span className="text-xs text-foreground font-medium">Optimizing Image...</span>
                            <span className="text-[10px] text-muted-foreground">Resizing & compressing for zero lag</span>
                          </div>
                        ) : hasImage ? (
                          <div className="relative aspect-[4/3] rounded-lg border border-border/50 overflow-hidden bg-black/40 group flex items-center justify-center">
                            <img
                              src={currentVal}
                              alt={slot.label}
                              className="w-full h-full object-contain p-2 transition-transform group-hover:scale-105"
                            />
                            {/* Hover Actions */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                              <label
                                className="p-2 rounded-lg bg-accent text-accent-foreground cursor-pointer hover:bg-accent/90 transition-colors shadow"
                                title="Replace this angle"
                              >
                                <Upload size={14} />
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleSingleSlotUpload(slot.key, e)}
                                  className="hidden"
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, [slot.key]: "" }))
                                }
                                className="p-2 rounded-lg bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors shadow"
                                title="Remove this angle"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center justify-center gap-1.5 aspect-[4/3] rounded-lg border-2 border-dashed border-border/70 hover:border-accent/70 bg-background/50 hover:bg-background/80 cursor-pointer transition-all p-3 text-center group">
                            <Upload
                              size={18}
                              className="text-muted-foreground group-hover:text-accent transition-colors"
                            />
                            <span className="text-xs text-foreground font-medium group-hover:text-accent transition-colors">
                              Upload {slot.shortName}
                            </span>
                            <span className="text-[10px] text-muted-foreground/70">
                              PNG, JPG or WebP (Auto-Compressed)
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleSingleSlotUpload(slot.key, e)}
                              className="hidden"
                            />
                          </label>
                        )}

                        {/* Direct URL input for this angle */}
                        <div className="pt-0.5">
                          <input
                            type="text"
                            value={currentVal}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, [slot.key]: e.target.value }))
                            }
                            placeholder={`Paste ${slot.shortName} URL or data URI...`}
                            className="w-full px-2.5 py-1.5 rounded-md bg-background border border-border/60 text-foreground text-[11px] font-mono focus:outline-none focus:ring-1 focus:ring-ring"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-card border-t border-border/60 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setModalMode("closed")}
                disabled={isSaving}
                className="px-4 py-2 rounded-lg text-sm border border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!form.name.trim() || isSaving || uploadingSlot !== null}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm bg-accent text-accent-foreground font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    {modalMode === "add" ? "Add Product" : "Save Changes"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Delete Product Confirmation Modal ──────────────────────────── */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setDeleteConfirm(null)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-xl border border-border/60 p-6 space-y-4">
            <h3 className="font-display text-xl text-foreground">
              Delete Product?
            </h3>
            <p className="text-sm text-muted-foreground">
              This will remove{" "}
              <strong>
                {products.find((p) => p.id === deleteConfirm)?.name}
              </strong>{" "}
              from the store.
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

      {/* ─── Reset Everything Confirmation Modal ───────────────────────── */}
      {resetConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setResetConfirm(false)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-xl border border-border/60 p-6 space-y-4">
            <h3 className="font-display text-xl text-foreground">
              Reset All Products?
            </h3>
            <p className="text-sm text-muted-foreground">
              This will restore all products to their original catalog.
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
