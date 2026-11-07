import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { isDiwaliActive } from "@/lib/festive-store";
import { DiyaIcon, KajuKatliIcon, LadooIcon, AnarIcon, SparklerIcon } from "@/components/DiwaliLayer";

const Instagram = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

const WhatsAppIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12.003 2c-5.52 0-9.99 4.47-9.99 9.99 0 1.76.46 3.42 1.27 4.87L2 22l5.31-1.39c1.4.76 2.99 1.19 4.69 1.19 5.52 0 10-4.48 10-10S17.52 2 12.003 2zm4.72 13.9c-.23.65-1.15 1.2-1.78 1.28-.55.07-1.26.1-3.66-.89-3.07-1.26-5.06-4.39-5.22-4.6-.15-.22-1.22-1.63-1.22-3.1 0-1.48.77-2.2 1.04-2.48.27-.27.6-.34.8-.34.2 0 .4.01.58.02.19.01.44-.07.69.53.25.6.85 2.08.92 2.23.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.38-.46.51-.16.15-.33.32-.14.65.19.33.85 1.41 1.83 2.28.84.75 1.54 1.24 1.87 1.41.33.17.52.14.72-.08.2-.23.85-.99 1.08-1.33.23-.34.46-.28.77-.16.31.12 1.99.94 2.33 1.11.34.17.57.25.65.39.08.14.08.82-.15 1.47z" />
  </svg>
);

import heroImg from "@/assets/hero-necklace.jpg";
import craftImg from "@/assets/craft-hands.jpg";
import mahadevImg from "@/assets/products/mahadev_1.jpg";
import eagleImg from "@/assets/products/eagle_1.jpg";
import d_monogramImg from "@/assets/products/d_monogram_1.jpg";
import floralImg from "@/assets/products/floral_geometric_1.jpg";
import promiseGridImg from "@/assets/promise-grid.jpg";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const collections = [
  { name: "Deities", tag: "01", img: mahadevImg, blurb: "Mahadev, Trishul & sacred deity motifs — devotion, carried in silver." },
  { name: "Spirit Animals", tag: "02", img: eagleImg, blurb: "The eagle. The lion. Totems shaped in 925 sterling silver." },
  { name: "Monograms", tag: "03", img: d_monogramImg, blurb: "Your initials, your name — personalised and hand-engraved for eternity." },
  { name: "Patterns", tag: "04", img: floralImg, blurb: "Floral, geometric, paisley — India's finest motifs in sterling silver." },
];

function Index() {
  const [diwaliActive, setDiwaliActive] = useState(false);

  useEffect(() => {
    setDiwaliActive(isDiwaliActive());

    const handleDiwaliChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ active: boolean }>;
      if (customEvent.detail !== undefined) {
        setDiwaliActive(customEvent.detail.active);
      } else {
        setDiwaliActive(isDiwaliActive());
      }
    };

    window.addEventListener("amrit-diwali-change", handleDiwaliChange);
    window.addEventListener("storage", () => setDiwaliActive(isDiwaliActive()));
    return () => {
      window.removeEventListener("amrit-diwali-change", handleDiwaliChange);
    };
  }, []);

  return (
    <main className="overflow-x-hidden bg-background text-foreground">
      <Nav />
      <Hero diwaliActive={diwaliActive} />
      {diwaliActive && <DiwaliFestiveSection />}
      <Marquee />
      <Collections />
      <Craft />
      <Ethos />
      <Testimonials />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b"
      style={{
        backgroundColor: "var(--nav-bg, rgba(107, 26, 58, 0.85))",
        borderColor: "var(--nav-border, rgba(250, 247, 242, 0.2))",
        color: "var(--nav-text, var(--foreground))",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center py-1">
          <img src={logoImg} alt="Amrit Silver Logo" className="h-12 w-auto object-contain mix-blend-screen select-none" />
        </Link>
        <nav className="hidden md:flex gap-10 text-xs uppercase tracking-[0.22em]">
          <Link to="/products" className="hover:text-accent transition-colors">Collection</Link>
          <Link to="/products" className="hover:text-accent transition-colors">Products</Link>
          <a href="#craft" className="hover:text-accent transition-colors">Craft</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </nav>
        <a
          href="https://wa.me/message/C2OJJDR7K7CNB1"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.22em] border-b border-foreground pb-0.5 hover:border-accent hover:text-accent transition-colors inline-flex items-center gap-1.5"
        >
          <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
          WhatsApp
        </a>
      </div>
    </motion.header>
  );
}

function Hero({ diwaliActive }: { diwaliActive?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] pt-16 grain overflow-hidden"
      style={{ backgroundColor: "var(--hero-bg, transparent)" }}
    >
      <motion.div style={{ scale }} className="absolute inset-0 -z-10">
        <img src={heroImg} alt="" loading="eager" fetchPriority="high" decoding="async" className="w-full h-full object-cover object-center opacity-90" width={1600} height={1920} />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, var(--hero-bg, var(--background)) 0%, transparent 40%, var(--hero-bg, var(--background)) 95%)",
          }}
        />
      </motion.div>

      <motion.div style={{ y, opacity }} className="max-w-[1400px] mx-auto px-6 md:px-10 pt-24 md:pt-32 pb-32 md:pb-40">
        <div className="grid md:grid-cols-12 gap-8 md:items-end md:min-h-[70svh]">
          <div className="md:col-span-8">
            {diwaliActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFB800]/25 border border-[#FFD700]/50 text-[#FFD700] text-xs font-display tracking-widest uppercase mb-6 shadow-[0_2px_20px_rgba(255,184,0,0.25)]"
              >
                <DiyaIcon className="w-5 h-5 shrink-0" />
                <span>शुभ दीपावली Auspicious Edition</span>
                <SparklerIcon className="w-4 h-4 shrink-0" />
              </motion.div>
            )}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-6"
            >
              Est. — Handcrafted in India
            </motion.p>
            <h1
              className="font-display text-[13vw] md:text-[9vw] leading-[0.9] tracking-tight pb-4"
              style={{ color: "var(--hero-heading, var(--foreground))" }}
            >
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Heirloom
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 1.0 }}
                className="script text-[14vw] md:text-[10vw] leading-[1.1] inline-block pr-[0.15em] pb-[0.15em]"
                style={{ color: "var(--hero-accent, var(--accent))" }}
              >
                in silver.
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="md:col-span-4 md:pb-12 space-y-6"
          >
            <p
              className="text-base md:text-lg max-w-sm leading-relaxed"
              style={{ color: "var(--hero-text, var(--foreground))", opacity: 0.85 }}
            >
              Amrit Silver is a family atelier crafting silver jewellery, idols and antiques the old way — by hand, by fire, by memory.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-3 group text-sm uppercase tracking-[0.28em]"
              style={{ color: "var(--hero-cta, var(--foreground))" }}
            >
              <span className="border-b border-current pb-0.5">See all designs</span>
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        Scroll
      </motion.div>
    </section>
  );
}

function DiwaliFestiveSection() {
  return (
    <section className="relative py-24 px-6 md:px-10 bg-gradient-to-b from-[#2E050E] via-[#4A0A1C] to-[#2E050E] text-[#FFFBF2] overflow-hidden border-y border-[#FFB800]/40">
      {/* Background festive glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFB800]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#E65100]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFB800]/20 border border-[#FFD700]/50 text-[#FFD700] text-xs uppercase tracking-widest font-display mb-4 shadow-sm">
            <DiyaIcon className="w-4 h-4" />
            <span>शुभ दीपावली उत्सव · Deepawali Heirlooms</span>
            <DiyaIcon className="w-4 h-4" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-[#FFD700] leading-tight">
            The Festival of Lights, <br />
            <span className="script text-[#FFFBF2] text-5xl md:text-7xl block mt-1">
              Celebrated in Pure Silver.
            </span>
          </h2>
          <p className="text-xs md:text-sm text-[#FFFBF2]/80 mt-4 leading-relaxed font-light">
            In our 4-generation tradition, silver is the embodiment of auspicious beginnings. Celebrate Dhanteras & Deepawali with sacred deity covers, puja silver, traditional mithai, and celebratory joy.
          </p>
        </div>

        {/* 3 Pillars of Diwali: Deepaks, Sweets, and Fireworks */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Deepaks & Sacred Deities */}
          <div className="p-6 md:p-8 rounded-2xl bg-[#1A0308]/80 border border-[#FFB800]/30 hover:border-[#FFD700] transition-all hover:shadow-[0_8px_30px_rgba(255,184,0,0.2)] flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <DiyaIcon className="w-10 h-10 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFB800]">
                  Puja & Devotion
                </span>
              </div>
              <h3 className="font-display text-2xl text-[#FFD700] mb-3">
                Sacred Deities & Deepaks
              </h3>
              <p className="text-xs text-[#FFFBF2]/75 leading-relaxed">
                Hand-engraved Mahadev Trishul, Goddess Lakshmi, and sacred motifs in pure 925 silver — eternal devotion to carry every day and illuminate your home altar.
              </p>
            </div>
            <div className="pt-6 border-t border-[#FFB800]/20 mt-6 flex items-center justify-between">
              <span className="text-[11px] text-[#FFD700] uppercase tracking-wider font-medium">925 Sterling Silver</span>
              <DiyaIcon className="w-4 h-4" />
            </div>
          </div>

          {/* Card 2: Festive Sweets & Shagun */}
          <div className="p-6 md:p-8 rounded-2xl bg-[#1A0308]/80 border border-[#FFB800]/30 hover:border-[#FFD700] transition-all hover:shadow-[0_8px_30px_rgba(255,184,0,0.2)] flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1.5">
                  <KajuKatliIcon className="w-9 h-9 group-hover:scale-110 transition-transform" />
                  <LadooIcon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFB800]">
                  Mithai & Shagun
                </span>
              </div>
              <h3 className="font-display text-2xl text-[#FFD700] mb-3">
                Kaju Katli & Royal Sweets
              </h3>
              <p className="text-xs text-[#FFFBF2]/75 leading-relaxed">
                Celebrating the timeless Indian tradition of Chandi ka Vark (pure silver leaf). Pair your bespoke phone cover with handcrafted silver coins and Diwali sweet boxes.
              </p>
            </div>
            <div className="pt-6 border-t border-[#FFB800]/20 mt-6 flex items-center justify-between">
              <span className="text-[11px] text-[#FFD700] uppercase tracking-wider font-medium">Shagun Gifting</span>
              <KajuKatliIcon className="w-4 h-4" />
            </div>
          </div>

          {/* Card 3: Firecrackers & Celebrations */}
          <div className="p-6 md:p-8 rounded-2xl bg-[#1A0308]/80 border border-[#FFB800]/30 hover:border-[#FFD700] transition-all hover:shadow-[0_8px_30px_rgba(255,184,0,0.2)] flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <AnarIcon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                  <SparklerIcon className="w-8 h-8 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFB800]">
                  Patakhe & Joy
                </span>
              </div>
              <h3 className="font-display text-2xl text-[#FFD700] mb-3">
                Sparklers & Anar Lights
              </h3>
              <p className="text-xs text-[#FFFBF2]/75 leading-relaxed">
                Like the golden sparks of Phuljhadi and flowerpot fountains, every chiseled groove on our silver catches light and sparkles brilliantly with movement.
              </p>
            </div>
            <div className="pt-6 border-t border-[#FFB800]/20 mt-6 flex items-center justify-between">
              <span className="text-[11px] text-[#FFD700] uppercase tracking-wider font-medium">Bespoke Sparkle</span>
              <SparklerIcon className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* CTA to Products */}
        <div className="text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FFB800] via-[#FFD700] to-[#FF8C00] text-[#330713] text-xs uppercase tracking-[0.25em] font-semibold hover:scale-105 transition-all shadow-[0_4px_25px_rgba(255,184,0,0.4)]"
          >
            <span>Explore Diwali Silver Collection</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Handcrafted", "•", "925 Silver", "•", "Heirloom", "•", "Made in India", "•", "Since Generations", "•"];
  const line = [...words, ...words, ...words, ...words];
  return (
    <section
      className="relative z-10 py-10 border-y border-border/60 overflow-hidden"
      style={{
        backgroundColor: "var(--marquee-bg, var(--wine-dark))",
        color: "var(--marquee-text, var(--foreground))",
      }}
    >
      <div className="flex marquee-track whitespace-nowrap gap-10">
        {[...line, ...line].map((w, i) => (
          <span
            key={i}
            className="font-display text-4xl md:text-6xl"
            style={{
              color: w === "•" ? "var(--marquee-dot, var(--gold))" : "var(--marquee-text, var(--foreground))",
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </section>
  );
}

function Collections() {
  return (
    <section id="collections" className="py-28 md:py-40 relative" style={{ backgroundColor: "var(--collections-bg, transparent)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4">— The Collection</p>
            <h2 className="font-display text-5xl md:text-7xl leading-none" style={{ color: "var(--collections-heading, var(--foreground))" }}>
              See our <span className="script text-gold-gradient">best sellers.</span>
            </h2>
          </div>
          <p className="max-w-sm text-foreground/70 leading-relaxed">
            Every piece begins as raw sterling silver and ends in the hands of someone who will keep it for a lifetime.
          </p>
        </div>

        <div className="space-y-6">
          {collections.map((c, i) => (
            <CollectionRow key={c.name} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionRow({ c, i }: { c: (typeof collections)[number]; i: number }) {
  const flip = i % 2 === 1;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-border/60 first:border-t-0"
    >
      <Link
        to="/products"
        className="group grid md:grid-cols-12 gap-6 items-center py-8 md:py-10"
      >
        <div className={`md:col-span-1 text-xs tracking-[0.3em] text-muted-foreground ${flip ? "md:order-3 md:text-right" : ""}`}>
          {c.tag}
        </div>
        <div className={`md:col-span-4 ${flip ? "md:order-1" : "md:order-2"} perspective-[1000px]`}>
          <motion.div
            style={{ y, backgroundColor: "var(--collection-card-bg, #FFFFFF)" }}
            whileHover={{ scale: 1.05, rotateY: flip ? -5 : 5, rotateX: 5 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/60 backdrop-blur-md after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-tr after:from-white/0 after:to-white/40 after:opacity-0 group-hover:after:opacity-100 after:transition-opacity after:duration-700"
          >
            <motion.img
              src={c.img}
              alt={c.name}
              loading="lazy"
              width={1000}
              height={1200}
              className="w-full h-full object-contain mix-blend-multiply"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>
        <div className={`md:col-span-7 ${flip ? "md:order-2 md:pr-16" : "md:order-3 md:pl-16"}`}>
          <h3
            className="font-display text-4xl md:text-6xl leading-none mb-4 group-hover:text-gold-gradient transition-all"
            style={{ color: "var(--collection-card-title, var(--foreground))" }}
          >
            {c.name}
          </h3>
          <p className="max-w-md mb-6" style={{ color: "var(--collection-card-text, var(--foreground))", opacity: 0.75 }}>
            {c.blurb}
          </p>
          <span
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em]"
            style={{ color: "var(--collection-link, var(--foreground))" }}
          >
            View pieces <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function Craft() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  return (
    <section
      id="craft"
      ref={ref}
      className="py-28 md:py-40 relative overflow-hidden"
      style={{
        backgroundColor: "var(--craft-bg, var(--wine-dark))",
        color: "var(--craft-text, var(--foreground))",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6 relative">
          <motion.div style={{ y }} className="relative aspect-[4/5] overflow-hidden">
            <img src={craftImg} alt="Silversmith at work" loading="lazy" width={1400} height={1600} className="w-full h-full object-cover" />
          </motion.div>
        </div>
        <div className="md:col-span-6">
          <p className="text-xs uppercase tracking-[0.4em] opacity-60 mb-6">— The Atelier</p>
          <h2
            className="font-display text-5xl md:text-7xl leading-[0.95] mb-8"
            style={{ color: "var(--craft-heading, var(--foreground))" }}
          >
            Struck by hand.<br />
            <span className="script text-gold-gradient">Held for lifetimes.</span>
          </h2>
          <p className="text-lg leading-relaxed opacity-80 max-w-lg mb-10">
            In our workshop, sterling silver is drawn, hammered and chased by fourth-generation silversmiths. No mould, no shortcut — only the slow rhythm of chisel on metal.
          </p>
          <div className="grid grid-cols-3 gap-6 border-t border-foreground/15 pt-8">
            {[
              ["04", "Generations"],
              ["925", "Sterling silver"],
              ["100%", "Handmade"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-4xl mb-1" style={{ color: "var(--craft-stat, var(--gold))" }}>{n}</div>
                <div className="text-[10px] uppercase tracking-[0.28em] opacity-60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Ethos() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  return (
    <section
      ref={ref}
      id="journal"
      className="py-28 md:py-40 overflow-hidden"
      style={{ backgroundColor: "var(--ethos-bg, transparent)" }}
    >
      <motion.div
        style={{ x: x1, color: "var(--ethos-watermark, rgba(250, 247, 242, 0.06))" }}
        className="whitespace-nowrap font-display text-[18vw] leading-none"
      >
        heirloom · heirloom · heirloom
      </motion.div>
      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 py-16 flex justify-center">
        <img
          src={promiseGridImg}
          alt="Amrit Silver Ethos & Brand Grid"
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-cover rounded-3xl"
        />
      </div>
      <motion.div
        style={{ x: x2, color: "var(--ethos-watermark, rgba(250, 247, 242, 0.06))" }}
        className="whitespace-nowrap font-display text-[18vw] leading-none text-right"
      >
        amrit · amrit · amrit
      </motion.div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { q: "The silver cover Amrit made for my phone is incredible. It feels so premium and the details are unmatched.", n: "Ananya R., Jaipur" },
    { q: "I've bought silver covers everywhere, but this 925 silver case has a soul of its own. Truly artisanal work.", n: "Kabir M., Udaipur" },
    { q: "They crafted a custom silver cover for my device and it looks absolutely stunning. Pure luxury.", n: "Priya S., Ajmer" },
    { q: "The craftsmanship on this silver phone cover is impeccable. It turns my phone into a piece of jewelry.", n: "Rahul T., Jaipur" },
    { q: "Received my 925 silver cover yesterday. The weight and the finish are beyond my expectations!", n: "Sneha K., Udaipur" },
    { q: "A beautifully hand-chased silver cover that perfectly fits my phone. Best purchase ever.", n: "Vikram S., Ajmer" },
    { q: "Nothing else in the market compares to this. A solid 925 silver cover that is just perfect.", n: "Meera D., Jaipur" },
    { q: "Absolutely mesmerized by the intricate design of my new silver phone cover.", n: "Arjun P., Udaipur" },
  ];
  const line = [...items, ...items];

  return (
    <section
      className="py-28 md:py-40 border-y border-border/60 overflow-hidden"
      style={{ backgroundColor: "var(--testimonials-bg, var(--wine-dark))" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-16">
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">— Kept & carried</p>
      </div>
      <div className="flex marquee-track gap-10 md:gap-16 w-max px-6">
        {[...line, ...line].map((t, i) => (
          <div
            key={i}
            className="w-[300px] md:w-[450px] shrink-0 space-y-6"
          >
            <p
              className="font-display text-2xl md:text-3xl leading-snug whitespace-normal"
              style={{ color: "var(--testimonial-quote, var(--foreground))" }}
            >
              "{t.q}"
            </p>
            <footer
              className="text-xs uppercase tracking-[0.28em]"
              style={{ color: "var(--testimonial-author, var(--muted-foreground))" }}
            >
              — {t.n}
            </footer>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="contact"
      className="py-24 md:py-32 relative"
      style={{ backgroundColor: "var(--footer-bg, transparent)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-6">— Enquire</p>
            <h2
              className="font-display text-5xl md:text-8xl leading-[0.9]"
              style={{ color: "var(--footer-heading, var(--foreground))" }}
            >
              Begin a<br />
              <span
                className="script"
                style={{ color: "var(--footer-accent, var(--accent))" }}
              >
                private commission.
              </span>
            </h2>
            <p className="max-w-md mt-8 text-foreground/70 leading-relaxed">
              Wedding sets, devotional idols, restored antiques — write to us and we'll design a piece that carries your family forward.
            </p>
          </div>
          <div className="md:col-span-5 space-y-5 md:pt-24">
            <a href="mailto:hello@amritsilver.in" className="flex items-center gap-3 group border-t border-border/60 pt-5">
              <Mail className="w-4 h-4" style={{ color: "var(--footer-link, var(--gold))" }} />
              <span className="text-lg group-hover:text-accent transition-colors">hello@amritsilver.in</span>
              <ArrowUpRight className="w-4 h-4 ml-auto group-hover:rotate-45 transition-transform" />
            </a>
            <a
              href="https://wa.me/message/C2OJJDR7K7CNB1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group border-t border-border/60 pt-5"
            >
              <Phone className="w-4 h-4" style={{ color: "var(--footer-link, var(--gold))" }} />
              <span className="text-lg group-hover:text-accent transition-colors">+91 78774 95326</span>
              <ArrowUpRight className="w-4 h-4 ml-auto group-hover:rotate-45 transition-transform" />
            </a>
            <a
              href="https://www.instagram.com/amritsilver.in?igsh=Y3NlcTFqcGZqejNl&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group border-t border-b border-border/60 py-5"
            >
              <Instagram className="w-4 h-4" style={{ color: "var(--footer-link, var(--gold))" }} />
              <span className="text-lg group-hover:text-accent transition-colors">@amritsilver.in</span>
              <ArrowUpRight className="w-4 h-4 ml-auto group-hover:rotate-45 transition-transform" />
            </a>
          </div>
        </div>

        <div className="border-t border-border/60 pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl normal-case tracking-normal text-foreground">Amrit</span>
            <span className="script text-xl text-gold-gradient normal-case tracking-normal">Silver</span>
          </div>
          <div className="flex items-center gap-1" style={{ color: "var(--footer-copy, var(--muted-foreground))" }}>
            <Link
              to="/admin"
              className="hover:text-foreground transition-colors cursor-default select-none"
              title="Atelier Access"
            >
              ©
            </Link>{" "}
            <span>{new Date().getFullYear()} Amrit Silver — Handcrafted in India</span>
            <Link
              to="/admin"
              aria-label="Atelier Access"
              className="inline-block w-1.5 h-1.5 rounded-full bg-transparent hover:bg-accent/40 transition-colors ml-1 cursor-default"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
