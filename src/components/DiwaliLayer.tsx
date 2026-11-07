import { useState, useEffect, useRef } from "react";
import { isDiwaliActive } from "@/lib/festive-store";
import { Sparkles, X, Gift, Flame, ChevronRight } from "lucide-react";

// ─── 1. Traditional Terracotta & Silver Diya (Deepak) ────────────────────────
export function DiyaIcon({
  className = "w-6 h-6",
  glowing = true,
}: {
  className?: string;
  glowing?: boolean;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_2px_12px_rgba(255,184,0,0.5)]"
      >
        {/* Ambient Glow */}
        {glowing && (
          <circle
            cx="32"
            cy="18"
            r="16"
            fill="radial-gradient(circle, rgba(255,184,0,0.6) 0%, rgba(255,100,0,0) 70%)"
            className="animate-pulse opacity-85"
          />
        )}

        {/* Diya Base / Oil Pot */}
        <path
          d="M10 38 C 12 52, 52 52, 54 38 C 50 44, 14 44, 10 38 Z"
          fill="url(#diyaBodyGrad)"
          stroke="#FFB800"
          strokeWidth="1.2"
        />
        <ellipse cx="32" cy="38" rx="22" ry="5.5" fill="#4A0818" stroke="#FFD700" strokeWidth="1" />

        {/* Traditional Auspicious Ghee Pond */}
        <ellipse cx="32" cy="38" rx="16" ry="3.5" fill="#C2410C" opacity="0.8" />

        {/* Outer Flickering Sacred Flame */}
        <path
          d="M32 9 C 35.5 17, 39 24, 32 35 C 25 24, 28.5 17, 32 9 Z"
          fill="url(#flameOuterGrad)"
          className="animate-[flicker_1.8s_ease-in-out_infinite]"
        />

        {/* Inner Golden Core Flame */}
        <path
          d="M32 15 C 34 20, 36 24, 32 32 C 28 24, 30 20, 32 15 Z"
          fill="#FFFBF2"
          className="animate-[flicker_1.1s_ease-in-out_infinite]"
        />

        <defs>
          <linearGradient id="diyaBodyGrad" x1="10" y1="38" x2="54" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFC107" />
            <stop offset="0.45" stopColor="#D4AF37" />
            <stop offset="1" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="flameOuterGrad" x1="32" y1="9" x2="32" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF275" />
            <stop offset="0.35" stopColor="#FF9800" />
            <stop offset="0.9" stopColor="#E65100" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// ─── 2. Kaju Katli Sweet (Cashew Diamond with Pure Silver Vark) ──────────────
export function KajuKatliIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`inline-block drop-shadow-md ${className}`}>
      {/* Rhombus Diamond Sweet */}
      <polygon
        points="32,6 58,32 32,58 6,32"
        fill="url(#kajuGrad)"
        stroke="#E2E8F0"
        strokeWidth="1.2"
      />
      {/* Pure Silver Leaf (Chandi ka Vark) layer */}
      <polygon
        points="32,10 52,30 38,44 14,26"
        fill="url(#varkGrad)"
        opacity="0.9"
      />
      {/* Delicate cut facets */}
      <line x1="32" y1="6" x2="32" y2="58" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" strokeDasharray="3 2" />
      <line x1="6" y1="32" x2="58" y2="32" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Silver shimmer spark */}
      <circle cx="36" cy="22" r="1.5" fill="#FFFFFF" className="animate-pulse" />
      <circle cx="26" cy="34" r="1.2" fill="#FFFFFF" className="animate-pulse" />

      <defs>
        <linearGradient id="kajuGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5ECE1" />
          <stop offset="0.5" stopColor="#E6D3BE" />
          <stop offset="1" stopColor="#D4BEA2" />
        </linearGradient>
        <linearGradient id="varkGrad" x1="14" y1="10" x2="52" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#F1F5F9" />
          <stop offset="0.7" stopColor="#CBD5E1" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── 3. Motichoor Ladoo Sweet (Saffron Pearls & Pistachio) ────────────────────
export function LadooIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`inline-block drop-shadow-md ${className}`}>
      {/* Golden Saffron Ladoo Sphere */}
      <circle cx="32" cy="34" r="23" fill="url(#ladooSphereGrad)" />
      
      {/* Motichoor Pearls Texture */}
      <circle cx="25" cy="23" r="3" fill="#FFC107" />
      <circle cx="37" cy="22" r="3.2" fill="#FFA000" />
      <circle cx="31" cy="29" r="2.5" fill="#FF8F00" />
      <circle cx="19" cy="33" r="2.8" fill="#FFB300" />
      <circle cx="44" cy="33" r="3" fill="#FF7043" opacity="0.9" />
      <circle cx="26" cy="41" r="3.2" fill="#FFA000" />
      <circle cx="38" cy="42" r="2.6" fill="#FFD54F" />
      <circle cx="32" cy="48" r="2.2" fill="#FF8F00" />

      {/* Pistachio Slivers & Silver Vark Specks */}
      <ellipse cx="32" cy="14" rx="4.5" ry="2.2" fill="#4CAF50" transform="rotate(-15 32 14)" stroke="#2E7D32" strokeWidth="0.8" />
      <ellipse cx="35" cy="13" rx="2.8" ry="1.4" fill="#81C784" />
      <ellipse cx="28" cy="15" rx="3.2" ry="1.8" fill="#C8E6C9" transform="rotate(25 28 15)" />
      <polygon points="30,22 33,20 34,24 29,24" fill="#FFFFFF" opacity="0.85" />

      <defs>
        <radialGradient id="ladooSphereGrad" cx="35%" cy="30%" r="65%">
          <stop stopColor="#FFD54F" />
          <stop offset="0.4" stopColor="#FFA000" />
          <stop offset="0.8" stopColor="#F57C00" />
          <stop offset="1" stopColor="#D84315" />
        </radialGradient>
      </defs>
    </svg>
  );
}

// ─── 4. Anar (Flowerpot Firecracker with Golden Sparks Fountain) ─────────────
export function AnarIcon({
  className = "w-6 h-6",
  sparking = true,
}: {
  className?: string;
  sparking?: boolean;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`inline-block drop-shadow-md ${className}`}>
      {/* Decorative Firecracker Cone */}
      <polygon points="32,25 49,58 15,58" fill="url(#anarConeGrad)" stroke="#FDE047" strokeWidth="1" />
      <rect x="13" y="58" width="38" height="4" rx="2" fill="#7C2D12" stroke="#FFD700" strokeWidth="0.8" />

      {/* Auspicious Patterns on Cone */}
      <line x1="22" y1="44" x2="42" y2="44" stroke="#FEF08A" strokeWidth="1.5" />
      <line x1="27" y1="34" x2="37" y2="34" stroke="#F97316" strokeWidth="1.5" />

      {/* Sparking Fountain Embers */}
      {sparking && (
        <g className="animate-pulse">
          <path d="M32 25 L32 7" stroke="#FFF275" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 23 L22 9" stroke="#FFB800" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M32 23 L42 9" stroke="#FFB800" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M32 23 L14 17" stroke="#FF5722" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M32 23 L50 17" stroke="#FF5722" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="32" cy="5" r="2.5" fill="#FFFFFF" />
          <circle cx="21" cy="8" r="1.5" fill="#FFE082" />
          <circle cx="43" cy="8" r="1.5" fill="#FFE082" />
        </g>
      )}

      <defs>
        <linearGradient id="anarConeGrad" x1="15" y1="25" x2="49" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B91C1C" />
          <stop offset="0.5" stopColor="#E11D48" />
          <stop offset="1" stopColor="#881337" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ─── 5. Phuljhadi (Hand Sparkler with Dancing Sparks) ────────────────────────
export function SparklerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`inline-block drop-shadow-md ${className}`}>
      {/* Wire */}
      <line x1="14" y1="54" x2="38" y2="30" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
      {/* Sparkler Pyrotechnic chemical stick */}
      <line x1="26" y1="42" x2="44" y2="24" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />

      {/* Sparkling Burning Tip */}
      <circle cx="44" cy="24" r="3.2" fill="#FFFBF2" className="animate-ping" />
      <line x1="44" y1="24" x2="57" y2="11" stroke="#FFD700" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="44" y1="24" x2="46" y2="7" stroke="#FFA000" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="44" y1="24" x2="61" y2="24" stroke="#FF5722" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="44" y1="24" x2="53" y2="35" stroke="#FFD54F" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="44" y1="24" x2="35" y2="13" stroke="#FFE082" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="59" cy="9" r="1.8" fill="#FFFFFF" />
      <circle cx="63" cy="26" r="1.4" fill="#FFC107" />
      <circle cx="46" cy="5" r="1.4" fill="#FFD54F" />
    </svg>
  );
}

// ─── 6. Firecracker Rocket ──────────────────────────────────────────────────
export function RocketIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={`inline-block drop-shadow-md ${className}`}>
      {/* Bamboo guide stick */}
      <line x1="18" y1="60" x2="44" y2="20" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(-32 40 24)">
        {/* Rocket Barrel */}
        <rect x="35" y="16" width="10" height="24" rx="2" fill="#DC2626" stroke="#FDE047" strokeWidth="1" />
        <polygon points="40,8 33,16 47,16" fill="#FBBF24" stroke="#B91C1C" strokeWidth="1" />
        <line x1="35" y1="26" x2="45" y2="26" stroke="#FDE047" strokeWidth="2" />
        {/* Fuse */}
        <path d="M40 40 Q40 46 37 48" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
        <circle cx="37" cy="48" r="1.6" fill="#EF4444" className="animate-ping" />
      </g>
    </svg>
  );
}

// ─── 7. Marigold (Genda Phool) & Mango Leaf Toran Ribbon ────────────────────
function ToranGarland() {
  const beads = Array.from({ length: 24 });
  return (
    <div className="absolute top-0 inset-x-0 h-4 flex justify-around pointer-events-none overflow-hidden z-20">
      {beads.map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          {/* Hanging thread */}
          <div className="w-[1px] h-2 bg-[#FFB800]/40" />
          {/* Flower: alternates between Yellow, Saffron & Mango Leaf */}
          {i % 3 === 0 ? (
            <div
              className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FFD54F] to-[#FFA000] border border-[#FF8F00] shadow-[0_1px_4px_rgba(255,160,0,0.5)]"
              title="Genda Phool"
            />
          ) : i % 3 === 1 ? (
            <div
              className="w-3 h-3 rounded-full bg-gradient-to-br from-[#FF7043] to-[#D84315] border border-[#BF360C] shadow-[0_1px_4px_rgba(216,67,21,0.5)]"
              title="Saffron Flower"
            />
          ) : (
            <div
              className="w-2.5 h-3 rounded-t-full bg-gradient-to-b from-[#2E7D32] to-[#1B5E20] border border-[#4CAF50]/40 shadow-sm"
              title="Aam Patta (Mango Leaf)"
            />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── 8. Fireworks Canvas Particle Physics Engine ────────────────────────────
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  radius: number;
  decay: number;
  gravity: number;
}

// ─── 9. Main Diwali Layer Component ─────────────────────────────────────────
export function DiwaliLayer() {
  const [active, setActive] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [sweetBoxOpen, setSweetBoxOpen] = useState(false);
  const [litDiyasCount, setLitDiyasCount] = useState(2);
  const [scrollProgress, setScrollProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameIdRef = useRef<number | null>(null);
  const lastScrollMilestoneRef = useRef<number>(-1);

  // Initialize and listen for Diwali toggle
  useEffect(() => {
    setActive(isDiwaliActive());

    const handleDiwaliChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ active: boolean }>;
      if (customEvent.detail !== undefined) {
        setActive(customEvent.detail.active);
      } else {
        setActive(isDiwaliActive());
      }
    };

    window.addEventListener("amrit-diwali-change", handleDiwaliChange);
    window.addEventListener("storage", () => setActive(isDiwaliActive()));
    return () => {
      window.removeEventListener("amrit-diwali-change", handleDiwaliChange);
    };
  }, []);

  // Canvas resize and render loop
  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isRunning = true;
    const render = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.98; // air drag
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      window.removeEventListener("resize", updateCanvasSize);
    };
  }, [active]);

  // Spawn firecrackers burst
  const burstFirecrackers = (originX?: number, originY?: number, burstSize = 48) => {
    if (typeof window === "undefined") return;
    const x = originX ?? window.innerWidth / 2;
    const y = originY ?? window.innerHeight / 3;

    const colors = [
      "#FFD700", // Gold
      "#FFA000", // Saffron
      "#FF5722", // Deep Orange
      "#FFF275", // Bright Yellow
      "#FFFFFF", // Pure Silver White
      "#00E5FF", // Cyan Sparkle
      "#FF1744", // Ruby Red
      "#76FF03", // Emerald Lime
    ];

    const newParticles: Particle[] = [];
    for (let i = 0; i < burstSize; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6.5;
      newParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: 1.8 + Math.random() * 2.8,
        decay: 0.012 + Math.random() * 0.018,
        gravity: 0.09,
      });
    }

    particlesRef.current.push(...newParticles);
  };

  // ─── 1. Firecrackers bursting on Website Open ──────────────────────────────
  useEffect(() => {
    if (!active) return;
    if (typeof window === "undefined") return;

    // Opening grand celebration fireworks sequence:
    const t1 = setTimeout(() => {
      burstFirecrackers(window.innerWidth * 0.28, window.innerHeight * 0.32, 55);
    }, 450);

    const t2 = setTimeout(() => {
      burstFirecrackers(window.innerWidth * 0.72, window.innerHeight * 0.28, 55);
    }, 950);

    const t3 = setTimeout(() => {
      burstFirecrackers(window.innerWidth * 0.5, window.innerHeight * 0.22, 65);
    }, 1500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [active]);

  // ─── 2. Elements occurring as user scrolls down ────────────────────────────
  useEffect(() => {
    if (!active) return;

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const current = window.scrollY / maxScroll;
      setScrollProgress(current);

      // Trigger celebratory sparks at scroll milestones
      const milestones = [0.22, 0.48, 0.72, 0.9];
      milestones.forEach((m, idx) => {
        if (current >= m && lastScrollMilestoneRef.current < idx) {
          lastScrollMilestoneRef.current = idx;
          // Alternate sides
          const x = idx % 2 === 0 ? 80 : window.innerWidth - 80;
          burstFirecrackers(x, window.innerHeight * 0.45, 32);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [active]);

  if (!active) return null;

  return (
    <>
      {/* ─── High Performance Fireworks Canvas Overlay ─────────────────────── */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[90] w-full h-full"
      />

      {/* ─── Ambient Floating Golden Sparks / Deepawali Night Atmosphere ─── */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        {/* Ambient rising gold embers */}
        <div className="absolute w-2 h-2 rounded-full bg-[#FFD700] opacity-60 shadow-[0_0_8px_#FFD700] left-[15%] bottom-1 animate-[float-up_12s_infinite_linear]" />
        <div className="absolute w-1.5 h-1.5 rounded-full bg-[#FF9800] opacity-50 shadow-[0_0_6px_#FF9800] left-[35%] bottom-2 animate-[float-up_16s_infinite_linear_2s]" />
        <div className="absolute w-2 h-2 rounded-full bg-[#FFF275] opacity-70 shadow-[0_0_10px_#FFF275] left-[65%] bottom-1 animate-[float-up_14s_infinite_linear_1s]" />
        <div className="absolute w-1.5 h-1.5 rounded-full bg-[#FF5722] opacity-50 shadow-[0_0_6px_#FF5722] left-[85%] bottom-3 animate-[float-up_18s_infinite_linear_3s]" />
      </div>

      {/* ─── Scroll-Occurring Floating Festive Side Elements ──────────────── */}
      {/* Left Margin Floating Diya (Appears as user scrolls past 15%) */}
      <div
        className={`fixed left-4 top-1/2 -translate-y-1/2 z-35 transition-all duration-700 pointer-events-auto hidden xl:flex flex-col items-center gap-1.5 bg-[#3E0613]/85 backdrop-blur-md p-2.5 rounded-full border border-[#FFB800]/50 shadow-[0_4px_20px_rgba(255,184,0,0.25)] ${
          scrollProgress > 0.15 ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12 pointer-events-none"
        }`}
      >
        <button
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            burstFirecrackers(rect.x + rect.width, rect.y);
          }}
          className="hover:scale-110 active:scale-95 transition-transform"
          title="Flickering Deepawali Diya (Click for sparks!)"
        >
          <DiyaIcon className="w-8 h-8" />
        </button>
        <span className="text-[8px] font-mono text-[#FFD700] uppercase tracking-wider">
          शुभ
        </span>
      </div>

      {/* Right Margin Floating Kaju Katli Sweet (Appears as user scrolls past 35%) */}
      <div
        className={`fixed right-4 top-1/2 -translate-y-1/2 z-35 transition-all duration-700 pointer-events-auto hidden xl:flex flex-col items-center gap-1.5 bg-[#3E0613]/85 backdrop-blur-md p-2.5 rounded-full border border-[#FFB800]/50 shadow-[0_4px_20px_rgba(255,184,0,0.25)] ${
          scrollProgress > 0.35 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12 pointer-events-none"
        }`}
      >
        <button
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            burstFirecrackers(rect.x, rect.y);
            setSweetBoxOpen(true);
          }}
          className="hover:scale-110 active:scale-95 transition-transform"
          title="Kaju Katli in Pure Silver Vark (Click to open Mithai box!)"
        >
          <KajuKatliIcon className="w-8 h-8" />
        </button>
        <span className="text-[8px] font-mono text-[#FFD700] uppercase tracking-wider">
          लाभ
        </span>
      </div>

      {/* Left Margin Floating Anar Firecracker (Appears as user scrolls past 60%) */}
      <div
        className={`fixed left-4 top-[65%] -translate-y-1/2 z-35 transition-all duration-700 pointer-events-auto hidden xl:flex flex-col items-center gap-1.5 bg-[#3E0613]/85 backdrop-blur-md p-2.5 rounded-full border border-[#FFB800]/50 shadow-[0_4px_20px_rgba(255,184,0,0.25)] ${
          scrollProgress > 0.58 ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12 pointer-events-none"
        }`}
      >
        <button
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            burstFirecrackers(rect.x + rect.width, rect.y, 40);
          }}
          className="hover:scale-110 active:scale-95 transition-transform"
          title="Anar Firecracker Fountain (Click to burst!)"
        >
          <AnarIcon className="w-8 h-8" />
        </button>
        <span className="text-[8px] font-mono text-[#FFD700] uppercase tracking-wider">
          अनार
        </span>
      </div>

      {/* ─── Top Auspicious Festive Announcement Ribbon + Toran ──────────── */}
      {!bannerDismissed && (
        <div className="relative z-[60] bg-gradient-to-r from-[#3E0613] via-[#5C0A1E] to-[#3E0613] border-b border-[#FFB800]/50 text-[#FFFBF2] py-2.5 px-4 text-center text-xs tracking-wider shadow-lg">
          <ToranGarland />

          <div className="flex flex-wrap items-center justify-center gap-2.5 md:gap-4 relative z-10 pt-1">
            {/* Left motifs */}
            <div className="flex items-center gap-1.5">
              <DiyaIcon className="w-5 h-5 shrink-0" />
              <KajuKatliIcon className="w-5 h-5 shrink-0 hidden sm:inline-block" />
            </div>

            <span className="font-display text-sm md:text-base font-semibold text-[#FFD700] tracking-wide">
              ✨ शुभ दीपावली · Shubh Deepawali
            </span>

            <span className="hidden lg:inline text-xs text-[#FFFBF2]/90 font-light">
              — Pure 925 Silver Heirlooms, Puja Coins & Gifting for the Festival of Lights
            </span>

            {/* Right motifs */}
            <div className="flex items-center gap-1.5">
              <LadooIcon className="w-5 h-5 shrink-0 hidden sm:inline-block" />
              <AnarIcon className="w-5 h-5 shrink-0 hidden sm:inline-block" />
              <DiyaIcon className="w-5 h-5 shrink-0" />
            </div>

            {/* Quick Action: Sweets & Crackers */}
            <div className="flex items-center gap-1.5 ml-2">
              <button
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  burstFirecrackers(rect.x + rect.width / 2, rect.y, 50);
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFB800]/25 hover:bg-[#FFB800]/40 border border-[#FFD700]/50 text-[#FFD700] text-[11px] font-sans transition-all hover:scale-105 active:scale-95"
                title="Burst Firecrackers"
              >
                <SparklerIcon className="w-3.5 h-3.5" />
                <span className="font-medium">Burst Crackers</span>
              </button>

              <button
                onClick={() => setSweetBoxOpen(true)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFBF2]/15 hover:bg-[#FFFBF2]/25 border border-[#FFFBF2]/40 text-[#FFFBF2] text-[11px] font-sans transition-all hover:scale-105"
                title="View Diwali Sweets & Puja Silver"
              >
                <KajuKatliIcon className="w-3.5 h-3.5" />
                <span>Mithai Thaali</span>
              </button>
            </div>

            <button
              onClick={() => setBannerDismissed(true)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-white/10 text-[#FFD700]/70 hover:text-[#FFD700] transition-colors"
              title="Dismiss banner"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}

      {/* ─── Floating Auspicious Corner Diya & Sparkler Widgets ───────────── */}
      {/* Bottom Left: Auspicious Deepak (Diya) Station */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-2.5 bg-[#3E0613]/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#FFB800]/60 shadow-[0_6px_30px_rgba(255,184,0,0.3)]">
        <button
          onClick={() => {
            setLitDiyasCount((c) => c + 1);
            burstFirecrackers(100, window.innerHeight - 80, 40);
          }}
          className="flex items-center gap-2 group cursor-pointer hover:scale-105 transition-transform"
          title="Click to light an auspicious diya!"
        >
          <DiyaIcon className="w-7 h-7" />
          <div className="text-left">
            <span className="block text-[11px] font-display text-[#FFD700] font-semibold tracking-widest uppercase">
              Light a Diya
            </span>
            <span className="block text-[9px] text-[#FFFBF2]/70 font-mono">
              {litDiyasCount} Deepaks Glowing ✨
            </span>
          </div>
        </button>
      </div>

      {/* Bottom Right: Celebratory Patakhe & Sweets Action Button */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 bg-[#3E0613]/90 backdrop-blur-md p-2 rounded-full border border-[#FFB800]/60 shadow-[0_6px_30px_rgba(255,184,0,0.3)]">
        {/* Anar Fountain Icon */}
        <button
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            burstFirecrackers(rect.x, rect.y, 45);
          }}
          className="p-2 rounded-full hover:bg-[#FFB800]/20 text-[#FFD700] transition-colors hover:scale-110 active:scale-95"
          title="Light Anar Firecracker"
        >
          <AnarIcon className="w-6 h-6" />
        </button>

        {/* Sparkler Phuljhadi */}
        <button
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            burstFirecrackers(rect.x, rect.y, 45);
          }}
          className="p-2 rounded-full hover:bg-[#FFB800]/20 text-[#FFD700] transition-colors hover:scale-110 active:scale-95"
          title="Ignite Sparkler (Phuljhadi)"
        >
          <SparklerIcon className="w-6 h-6" />
        </button>

        {/* Sweets Thaali */}
        <button
          onClick={() => setSweetBoxOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#FFB800] to-[#FF8C00] text-[#330713] text-xs font-semibold uppercase tracking-wider hover:from-[#FFD700] hover:to-[#FFA500] shadow-md transition-all hover:scale-105 active:scale-95"
        >
          <KajuKatliIcon className="w-4 h-4" />
          <span>Mithai & Shagun</span>
        </button>
      </div>

      {/* ─── Interactive Diwali Sweets & Shagun Thaali Drawer / Modal ─────── */}
      {sweetBoxOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setSweetBoxOpen(false)}
          />
          <div className="relative w-full max-w-lg bg-gradient-to-b from-[#4A0A1C] via-[#330713] to-[#1F040B] text-[#FFFBF2] rounded-3xl border border-[#FFB800]/60 shadow-[0_10px_50px_rgba(255,184,0,0.35)] overflow-hidden">
            {/* Header with Toran */}
            <div className="relative pt-6 pb-4 px-6 border-b border-[#FFB800]/30 text-center">
              <ToranGarland />
              <button
                onClick={() => setSweetBoxOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-[#FFD700]/70 hover:text-[#FFD700] transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex justify-center items-center gap-2 mb-1">
                <DiyaIcon className="w-6 h-6" />
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#FFD700] tracking-wide">
                  शुभ दीपावली उपहार
                </h3>
                <DiyaIcon className="w-6 h-6" />
              </div>
              <p className="text-xs text-[#FFFBF2]/80 uppercase tracking-[0.25em] font-light">
                Shubh Deepawali Sweets & Pure Silver Shagun
              </p>
            </div>

            {/* Thaali Content */}
            <div className="p-6 space-y-6">
              {/* Sweets Platter */}
              <div className="bg-[#26050E]/80 rounded-2xl border border-[#FFB800]/30 p-5">
                <div className="text-center mb-4">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#FFB800]">
                    Auspicious Festive Offerings
                  </span>
                  <h4 className="font-display text-lg text-[#FFD700]">
                    Amrit Silver Deepawali Mithai Thaali
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Kaju Katli Card */}
                  <div
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      burstFirecrackers(rect.x + rect.width / 2, rect.y, 45);
                    }}
                    className="p-4 rounded-xl bg-[#3E0613]/90 border border-[#FFB800]/40 flex flex-col items-center text-center cursor-pointer hover:border-[#FFD700] hover:scale-105 transition-all group"
                  >
                    <KajuKatliIcon className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="font-display text-base font-semibold text-[#FFD700]">
                      Kaju Katli
                    </span>
                    <span className="text-[10px] text-[#FFFBF2]/70 mt-1 leading-snug">
                      Layered in Chandi ka Vark (Pure Silver Leaf)
                    </span>
                    <span className="text-[9px] text-[#FFB800] mt-2 font-mono uppercase">
                      Click to Taste ✨
                    </span>
                  </div>

                  {/* Motichoor Ladoo Card */}
                  <div
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      burstFirecrackers(rect.x + rect.width / 2, rect.y, 45);
                    }}
                    className="p-4 rounded-xl bg-[#3E0613]/90 border border-[#FFB800]/40 flex flex-col items-center text-center cursor-pointer hover:border-[#FFD700] hover:scale-105 transition-all group"
                  >
                    <LadooIcon className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="font-display text-base font-semibold text-[#FFD700]">
                      Motichoor Ladoo
                    </span>
                    <span className="text-[10px] text-[#FFFBF2]/70 mt-1 leading-snug">
                      Saffron Pearls with Cardamom & Pistachio
                    </span>
                    <span className="text-[9px] text-[#FFB800] mt-2 font-mono uppercase">
                      Click to Taste ✨
                    </span>
                  </div>
                </div>
              </div>

              {/* Dhanteras & Diwali Silver Significance */}
              <div className="space-y-2 text-center px-2">
                <p className="text-xs text-[#FFFBF2]/90 leading-relaxed font-light">
                  In our family tradition, purchasing <strong>Pure 925 Sterling Silver</strong> on Dhanteras & Diwali invites the eternal blessings of Goddess Lakshmi & Lord Ganesha into your home.
                </p>
                <p className="text-[11px] text-[#FFB800]/90 italic font-display">
                  "May your year be as pure, luminous, and timeless as silver."
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    burstFirecrackers(window.innerWidth / 2, window.innerHeight / 2, 60);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FFB800]/20 border border-[#FFB800]/60 text-[#FFD700] font-sans text-xs uppercase tracking-wider font-semibold hover:bg-[#FFB800]/30 transition-all active:scale-95"
                >
                  <SparklerIcon className="w-4 h-4" />
                  Burst Firecrackers
                </button>

                <a
                  href="https://wa.me/message/C2OJJDR7K7CNB1?text=Shubh%20Deepawali!%20I%20would%20like%20to%20enquire%20about%20Amrit%20Silver%20Diwali%20Heirlooms%20and%20Puja%20Coins."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#FFB800] to-[#FF8C00] text-[#330713] font-sans text-xs uppercase tracking-wider font-bold hover:from-[#FFD700] hover:to-[#FFA500] shadow-lg transition-all hover:scale-[1.02] active:scale-95"
                >
                  <span>Enquire Diwali Silver</span>
                  <ChevronRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
