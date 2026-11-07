import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Amrit Silver" },
      {
        name: "description",
        content:
          "Review the handcrafted 925 silver phone covers in your Amrit Silver cart before commissioning.",
      },
      { property: "og:title", content: "Your Cart — Amrit Silver" },
      {
        property: "og:description",
        content: "Handcrafted 925 silver phone covers, reserved for you.",
      },
    ],
  }),
  component: CartPage,
});

const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);

function CartPage() {
  const { items, setQty, remove, subtotal, clear } = useCart();
  const shipping = items.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <main
      className="min-h-screen text-foreground overflow-x-hidden pt-24 pb-24"
      style={{ backgroundColor: "var(--cart-bg, var(--background))" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Continue browsing
          </Link>
          <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {items.length} {items.length === 1 ? "piece" : "pieces"}
          </span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl md:text-6xl leading-tight mb-2 text-gold-gradient inline-block"
        >
          Your Cart
        </motion.h1>
        <p className="text-sm text-muted-foreground mb-12 max-w-md">
          Each piece is commissioned and hand-finished in 925 sterling silver. Reserved until you
          confirm.
        </p>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-start">
            <ul className="divide-y divide-border/50 border-y border-border/50">
              <AnimatePresence initial={false}>
                {items.map((it) => (
                  <motion.li
                    key={it.key}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="py-6 flex gap-5 md:gap-8"
                  >
                    <Link
                      to="/products/$productId"
                      params={{ productId: it.productId }}
                      className="shrink-0 w-24 h-28 md:w-28 md:h-32 overflow-hidden rounded-2xl bg-white border border-border/60"
                    >
                      <img
                        src={it.img}
                        alt={it.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover mix-blend-multiply"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
                            {it.productId}
                          </div>
                          <Link
                            to="/products/$productId"
                            params={{ productId: it.productId }}
                            className="font-display text-lg md:text-xl leading-tight hover:text-accent transition-colors"
                          >
                            {it.name}
                          </Link>
                          <div className="text-xs text-muted-foreground mt-1">{it.device}</div>
                        </div>
                        <div className="font-display text-base md:text-lg whitespace-nowrap">
                          {it.price}
                        </div>
                      </div>

                      <div className="mt-auto pt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border border-border/70">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() => setQty(it.key, it.qty - 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-10 text-center text-sm tabular-nums">{it.qty}</span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() => setQty(it.key, it.qty + 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            remove(it.key);
                            toast("Removed from cart", { description: it.name });
                          }}
                          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <aside className="lg:sticky lg:top-24 bg-muted/40 border border-border/60 p-8 rounded-none">
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
                Order Summary
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="tabular-nums">₹{formatINR(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="tabular-nums text-muted-foreground">
                    {shipping === 0 ? "Complimentary" : `₹${formatINR(shipping)}`}
                  </dd>
                </div>
              </dl>
              <div className="mt-6 pt-6 border-t border-border/60 flex items-baseline justify-between">
                <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  Total
                </span>
                <span className="font-display text-2xl tabular-nums">₹{formatINR(total)}</span>
              </div>

              <button
                onClick={() => {
                  const lines = items.map((it, idx) =>
                    `${idx + 1}. *${it.name}* (${it.productId})\n   📱 Device: ${it.device}\n   💰 Price: ${it.price} × ${it.qty}`
                  );

                  const grandTotal = `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(total)}`;

                  const messageText =
                    `Hi! 👋 I'd like to place a commission with *Amrit Silver*.\n\n` +
                    `*Order Details:*\n` +
                    lines.join("\n\n") +
                    `\n\n─────────────────\n` +
                    `🧾 *Total: ${grandTotal}*\n` +
                    `─────────────────\n\n` +
                    `Please confirm availability and estimated delivery. Thank you! 🙏`;

                  const whatsappUrl = `https://wa.me/917877495326?text=${encodeURIComponent(messageText)}`;
                  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

                  toast.success("Opening WhatsApp...", {
                    description: "Your order details are pre-filled. Just hit Send!",
                  });
                }}
                className="mt-8 w-full py-4 px-6 uppercase tracking-[0.2em] text-xs transition-colors shadow-sm font-medium"
                style={{
                  backgroundColor: "var(--cart-checkout-bg, var(--accent))",
                  color: "var(--cart-checkout-text, var(--accent-foreground))",
                }}
              >
                Commission Now
              </button>
              <button
                onClick={() => {
                  clear();
                  toast("Cart cleared");
                }}
                className="mt-3 w-full bg-transparent border border-border text-muted-foreground py-3 px-6 uppercase tracking-[0.2em] text-[11px] hover:text-foreground hover:border-foreground transition-colors"
              >
                Clear Cart
              </button>

              <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
                Every commission is drawn, chased and finished by hand. Please allow 7–10 business
                days from confirmation.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="border border-dashed border-border/70 py-24 px-8 flex flex-col items-center text-center"
    >
      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-6">
        <ShoppingBag className="w-6 h-6 text-muted-foreground" />
      </div>
      <h2 className="font-display text-2xl md:text-3xl mb-3">Your cart is quiet.</h2>
      <p className="text-sm text-muted-foreground max-w-sm mb-8">
        Nothing reserved yet. Wander the collection and add a piece worth living with.
      </p>
      <Link
        to="/products"
        className="inline-flex items-center gap-2 bg-foreground text-background py-3.5 px-6 uppercase tracking-[0.2em] text-xs hover:bg-foreground/90 transition-colors"
      >
        Explore the Collection
      </Link>
    </motion.div>
  );
}
