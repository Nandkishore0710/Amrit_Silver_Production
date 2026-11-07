import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, ArrowLeft, ShoppingBag } from "lucide-react";

import craftImg from "@/assets/craft-hands.jpg";
import logoImg from "@/assets/logo.png";
import { products, type Product } from "@/data/products";
import { getLiveProducts, loadCategories, DEFAULT_CATEGORIES } from "@/lib/product-store";
import { isDiwaliActive } from "@/lib/festive-store";
import { DiyaIcon, KajuKatliIcon, SparklerIcon } from "@/components/DiwaliLayer";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Silver Phone Covers — Amrit Silver" },
      { name: "description", content: "Handcrafted 925 silver phone covers by Amrit Silver — deity, spirit-animal, monogram and embroidery editions for iPhone & Galaxy." },
      { property: "og:title", content: "Silver Phone Covers — Amrit Silver" },
      { property: "og:description", content: "Deity, spirit-animal, monogram and embroidery editions — handcrafted in 925 silver." },
    ],
  }),
  component: Products,
});

function Products() {
  const [productList, setProductList] = useState<Product[]>(products);
  const [categories, setCategories] = useState<string[]>(DEFAULT_CATEGORIES);
  const [active, setActive] = useState<string>("All");

  useEffect(() => {
    setProductList(getLiveProducts());
    setCategories(loadCategories());

    const handleUpdate = () => {
      setProductList(getLiveProducts());
      setCategories(loadCategories());
    };

    const handleCatUpdate = (e: Event) => {
      const custom = e as CustomEvent<string[]>;
      if (custom.detail) setCategories(custom.detail);
      else setCategories(loadCategories());
    };

    window.addEventListener("amrit-products-change", handleUpdate);
    window.addEventListener("amrit-categories-change", handleCatUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("amrit-products-change", handleUpdate);
      window.removeEventListener("amrit-categories-change", handleCatUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const allFilters = ["All", ...categories];
  const filtered = active === "All" ? productList : productList.filter((p) => p.category === active);

  return (
    <main
      className="min-h-screen overflow-x-hidden text-foreground"
      style={{
        backgroundColor: "var(--catalog-bg, var(--background))",
        color: "var(--foreground)",
      }}
    >
      <ProductsNav />
      <ProductsHero />
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 pb-28">
        {/* Sticky Filter Bar */}
        <div
          className="sticky top-16 z-30 -mx-6 md:-mx-10 px-6 md:px-10 py-5 backdrop-blur-md border-b mb-12 md:mb-16 transition-colors"
          style={{
            backgroundColor: "var(--nav-bg, var(--background))",
            borderColor: "var(--border, rgba(255, 255, 255, 0.15))",
          }}
        >
          <div className="flex gap-3 md:gap-6 overflow-x-auto no-scrollbar">
            {allFilters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`shrink-0 text-[11px] md:text-xs uppercase tracking-[0.28em] pb-1 border-b transition-colors ${
                  active === f ? "border-foreground text-foreground font-medium" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                style={{
                  color: active === f ? "var(--catalog-filter-active, var(--foreground))" : "var(--catalog-filter-inactive, var(--muted-foreground))",
                  borderColor: active === f ? "var(--catalog-filter-active, var(--foreground))" : "transparent",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-14 md:gap-y-20"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} p={p} i={i} />
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-display text-xl">No pieces in this collection yet.</p>
            <p className="text-xs text-muted-foreground mt-2">Select "All" to browse all handcrafted covers.</p>
          </div>
        )}
      </section>

      <CommissionCTA />
    </main>
  );
}

function ProductsNav() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b transition-colors"
      style={{
        backgroundColor: "var(--nav-bg, var(--background))",
        borderColor: "var(--nav-border, var(--border))",
        color: "var(--nav-text, var(--foreground))",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center py-1">
          <img src={logoImg} alt="Amrit Silver Logo" className="h-12 w-auto object-contain mix-blend-screen select-none" />
        </Link>
        <nav className="hidden md:flex gap-10 text-xs uppercase tracking-[0.22em]">
          <Link
            to="/"
            className="hover:text-accent transition-colors"
            style={{ color: "var(--nav-text, var(--foreground))" }}
          >
            Home
          </Link>
          <Link
            to="/products"
            className="transition-colors font-medium"
            style={{ color: "var(--nav-hover, var(--accent))" }}
          >
            Covers
          </Link>
          <Link
            to="/"
            hash="craft"
            className="hover:text-accent transition-colors"
            style={{ color: "var(--nav-text, var(--foreground))" }}
          >
            Craft
          </Link>
          <Link
            to="/"
            hash="contact"
            className="hover:text-accent transition-colors"
            style={{ color: "var(--nav-text, var(--foreground))" }}
          >
            Contact
          </Link>
        </nav>
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] border-b pb-0.5 transition-colors"
          style={{
            borderColor: "var(--nav-text, var(--foreground))",
            color: "var(--nav-text, var(--foreground))",
          }}
        >
          <ShoppingBag className="w-3.5 h-3.5" /> Cart
        </Link>
      </div>
    </motion.header>
  );
}

function ProductsHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  return (
    <section
      ref={ref}
      className="pt-32 md:pt-40 pb-16 md:pb-24 grain relative overflow-hidden transition-colors"
      style={{
        backgroundColor: "var(--catalog-bg, var(--background))",
        color: "var(--foreground)",
      }}
    >
      <motion.div style={{ y }} className="max-w-[1400px] mx-auto px-6 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </Link>
        {isDiwaliActive() && (
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFB800]/25 border border-[#FFD700]/50 text-[#FFD700] text-xs font-display tracking-widest uppercase mb-6 shadow-sm">
            <DiyaIcon className="w-4 h-4" />
            <span>शुभ दीपावली Special Editions</span>
            <KajuKatliIcon className="w-4 h-4" />
          </div>
        )}
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-6">— Silver Phone Covers</p>
        <h1 className="font-display text-[13vw] md:text-[8vw] leading-[0.9] tracking-tight pb-4">
          {"Jewellery,".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.04, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {c === " " ? "\u00A0" : c}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 1.2 }}
            className="script text-gold-gradient text-[15vw] md:text-[9.5vw] leading-[1.1] inline-block pr-[0.15em] pb-[0.15em]"
          >
            for your phone.
          </motion.span>
        </h1>
        <p className="max-w-xl mt-10 text-foreground/70 leading-relaxed">
          Every cover is drawn, chased and finished by hand in 925 silver — deities, spirit animals, monograms and embroidery. Tell us your device, we build the piece around it.
        </p>
      </motion.div>
    </section>
  );
}

function ProductCard({ p, i }: { p: Product; i: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link 
        to="/products/$productId" 
        params={{ productId: p.id }}
        className="group block perspective-[1000px]"
      >
      <motion.div 
        whileHover={{ scale: 1.05, rotateY: 3, rotateX: 3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border backdrop-blur-md mb-5 after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-tr after:from-white/0 after:to-white/40 after:opacity-0 group-hover:after:opacity-100 after:transition-opacity after:duration-700"
        style={{
          backgroundColor: "var(--catalog-card-bg, #FFFFFF)",
          borderColor: "var(--catalog-card-border, rgba(255, 255, 255, 0.6))",
        }}
      >
        <motion.img
          src={p.img}
          alt={`${p.name} — silver phone cover for ${p.device}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain mix-blend-multiply"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute top-3 left-3 text-[10px] tracking-[0.28em] uppercase bg-background/80 backdrop-blur-sm px-2.5 py-1">
          {p.id}
        </div>
        <div className="absolute top-3 right-3 text-[10px] tracking-[0.24em] uppercase bg-background/80 backdrop-blur-sm px-2.5 py-1">
          {p.device}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] bg-foreground text-background px-3 py-2">
            Enquire <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </motion.div>
      <div className="flex items-baseline justify-between gap-4 mb-2">
        <h3
          className="font-display text-2xl md:text-3xl leading-tight group-hover:text-gold-gradient transition-all"
          style={{ color: "var(--catalog-title, var(--foreground))" }}
        >
          {p.name}
        </h3>
        <div className="flex items-baseline gap-2.5 shrink-0">
          {p.originalPrice && p.originalPrice.trim() !== "" && (
            <span
              className="line-through text-xs md:text-sm font-sans tracking-tight opacity-75 decoration-[#FFB800] decoration-[1.5px]"
              style={{ color: "var(--muted-foreground, #EDE7DF)" }}
              title="Original Price / MRP"
            >
              {p.originalPrice}
            </span>
          )}
          <span
            className="font-display text-lg md:text-xl shrink-0 font-semibold"
            style={{ color: "var(--catalog-price, var(--accent))" }}
          >
            {p.price}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
        <span>{p.category}</span>
        <span>925 Silver</span>
      </div>
      <p className="text-sm text-foreground/70 mt-3 leading-relaxed">{p.blurb}</p>
      </Link>
    </motion.div>
  );
}

function CommissionCTA() {
  return (
    <section
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ backgroundColor: "var(--catalog-cta-bg, var(--wine-dark))", color: "var(--foreground)" }}
    >
      <div
        className="absolute inset-0 opacity-25"
        style={{ backgroundImage: `url(${craftImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.8))" }} />
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative">
        <p className="text-xs uppercase tracking-[0.4em] opacity-70 mb-6">— Bespoke</p>
        <h2 className="font-display text-5xl md:text-7xl leading-[0.95] mb-8 max-w-3xl">
          Want your deity, your name, your animal?{" "}
          <span className="script text-gold-gradient">
            Let us make it.
          </span>
        </h2>
        <Link
          to="/"
          hash="contact"
          className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.28em] group"
        >
          <span className="border-b border-foreground pb-0.5">
            Start a commission
          </span>
          <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
