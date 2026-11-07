import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Check, ChevronDown, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { getLiveProductById } from "@/lib/product-store";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";


export const Route = createFileRoute("/products/$productId")({
  component: ProductDetails,
  loader: ({ params }) => {
    const product = getLiveProductById(params.productId) || products.find((p) => p.id === params.productId);
    if (!product) throw new Error("Product not found");
    return product;
  },
});

const deviceModels = [
  "iPhone 17 Pro Max",
  "iPhone 17 Pro",
  "iPhone 17",
  "iPhone 16 Pro Max",
  "iPhone 16 Pro",
  "iPhone 16",
  "iPhone 15 Pro Max",
  "iPhone 15 Pro",
  "Galaxy S26 Ultra",
  "Galaxy S26+",
  "Galaxy S26",
  "Galaxy S25 Ultra",
];

const angleLabels = ["Front", "Side", "Back", "Detail"];

function ProductDetails() {
  const product = Route.useLoaderData();
  const [selectedDevice, setSelectedDevice] = useState(product.device);
  const [activeImg, setActiveImg] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const { add, count } = useCart();
  const navigate = useNavigate();

  const images = product.images ?? [product.img];

  const prev = () => setActiveImg((i) => (i - 1 + images.length) % images.length);
  const next = () => setActiveImg((i) => (i + 1) % images.length);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      add(product, selectedDevice, 1);
      setIsAdding(false);
      toast.success("Added to cart", {
        description: `${product.name} (${selectedDevice}) has been added to your cart.`,
        action: { label: "View cart", onClick: () => navigate({ to: "/cart" }) },
      });
    }, 400);
  };

  const handleBuyNow = () => {
    add(product, selectedDevice, 1);
    navigate({ to: "/cart" });
  };

  return (
    <main
      className="min-h-screen text-foreground overflow-x-hidden pt-24 pb-20"
      style={{ backgroundColor: "var(--detail-bg, var(--background))" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Collection
          </Link>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> Cart ({count})
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            {/* Main image */}
            <div className="relative group perspective-[1000px]">
              <motion.div
                className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/60 backdrop-blur-md after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-tr after:from-white/0 after:to-white/40 after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-700"
                whileHover={{ rotateY: 2, rotateX: 2 }}
                transition={{ duration: 0.5 }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={images[activeImg]}
                    alt={`${product.name} — ${angleLabels[activeImg] ?? `Angle ${activeImg + 1}`}`}
                    className="w-full h-full object-contain mix-blend-multiply"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className="absolute top-4 left-4 text-[10px] tracking-[0.28em] uppercase bg-background/80 backdrop-blur-sm px-2.5 py-1 text-foreground">
                  {product.id}
                </div>
                <div className="absolute top-4 right-4 text-[10px] tracking-[0.28em] uppercase bg-background/80 backdrop-blur-sm px-2.5 py-1 text-foreground">
                  {angleLabels[activeImg] ?? `Angle ${activeImg + 1}`}
                </div>
                {/* Prev/Next arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={prev}
                      aria-label="Previous angle"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={next}
                      aria-label="Next angle"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </motion.div>
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    aria-label={`View ${angleLabels[i] ?? `angle ${i + 1}`}`}
                    className={`relative aspect-square overflow-hidden rounded-xl bg-white border-2 transition-all duration-300 ${
                      activeImg === i
                        ? "border-foreground/60 shadow-md scale-105"
                        : "border-border/40 hover:border-foreground/30 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={angleLabels[i] ?? `Angle ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                    <div className="absolute bottom-0 inset-x-0 text-[8px] uppercase tracking-[0.2em] text-center bg-background/70 backdrop-blur-sm py-0.5 text-foreground/80">
                      {angleLabels[i] ?? `${i + 1}`}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <div className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {product.category}
            </div>

            <h1
              className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 inline-block"
              style={{ color: "var(--detail-title, var(--foreground))" }}
            >
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 mb-8">
              {product.originalPrice && (
                <span className="line-through text-base md:text-lg text-muted-foreground/60 font-sans">
                  {product.originalPrice}
                </span>
              )}
              <span
                className="font-display text-2xl md:text-3xl font-semibold"
                style={{ color: "var(--detail-price, var(--accent))" }}
              >
                {product.price}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                  Festive Price
                </span>
              )}
            </div>

            <p className="text-foreground/80 leading-relaxed mb-10 max-w-md text-sm md:text-base">
              {product.blurb} Every piece is drawn, chased and finished entirely by hand in 925 sterling silver, ensuring a unique finish that will age beautifully with time.
            </p>

            <div className="space-y-6 max-w-md">
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium block">
                  Select Device Model
                </label>
                <div className="relative">
                  <select
                    value={selectedDevice}
                    onChange={(e) => setSelectedDevice(e.target.value)}
                    className="w-full appearance-none border rounded-none px-4 py-3.5 text-sm outline-none transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--detail-selector-bg, var(--card))",
                      color: "var(--detail-selector-text, var(--foreground))",
                      borderColor: "var(--border)",
                    }}
                  >
                    {deviceModels.map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div className="pt-4 grid grid-cols-1 gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className="py-4 px-6 uppercase tracking-[0.2em] text-xs transition-colors flex items-center justify-center gap-2 relative shadow-sm"
                  style={{
                    backgroundColor: "var(--detail-btn-bg, var(--primary))",
                    color: "var(--detail-btn-text, var(--primary-foreground))",
                  }}
                >
                  {isAdding ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin"
                    />
                  ) : (
                    "Add to Cart"
                  )}
                </button>
                <button onClick={handleBuyNow} className="bg-transparent border border-foreground text-foreground py-4 px-6 uppercase tracking-[0.2em] text-xs hover:bg-foreground hover:text-background transition-colors">
                  Buy it now
                </button>
              </div>

              <div className="pt-8 mt-8 border-t border-border/40 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Material</div>
                  <div className="text-sm">925 Sterling Silver</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Crafting Time</div>
                  <div className="text-sm">7-10 Business Days</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Finish</div>
                  <div className="text-sm">Hand-Chased & Polished</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Shipping</div>
                  <div className="text-sm">Complimentary</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
