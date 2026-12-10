/**
 * Animated product illustrations used in the demos (hero, e-commerce story, "See it in action").
 * Pure SVG: no image downloads, crisp on every screen. Swap for real product photos any time.
 */

export type ProductKey =
  | "kurta"
  | "saree"
  | "denim"
  | "sneakers"
  | "tshirt"
  | "lehenga"
  | "handbag"
  | "watch"
  | "sunglasses"
  | "necklace"
  | "helmet"
  | "wheel"
  | "gloves"
  | "headlight";

const BG: Record<ProductKey, [string, string]> = {
  kurta: ["#fbcfe8", "#db2777"],
  saree: ["#fde68a", "#c2410c"],
  denim: ["#bfdbfe", "#1d4ed8"],
  sneakers: ["#e5e7eb", "#6b7280"],
  tshirt: ["#bbf7d0", "#15803d"],
  lehenga: ["#fecdd3", "#9f1239"],
  handbag: ["#fed7aa", "#9a3412"],
  watch: ["#e9d5ff", "#6d28d9"],
  sunglasses: ["#a5f3fc", "#0e7490"],
  necklace: ["#fef3c7", "#a16207"],
  helmet: ["#fecaca", "#b91c1c"],
  wheel: ["#d1d5db", "#374151"],
  gloves: ["#c7d2fe", "#3730a3"],
  headlight: ["#bae6fd", "#0369a1"],
};

export function ProductArt({ k, className = "", still = false }: { k: ProductKey; className?: string; still?: boolean }) {
  const [a, b] = BG[k];
  const id = `p-${k}`;
  return (
    <div className={`product-art relative overflow-hidden ${still ? "" : "is-live"} ${className}`} style={{ background: `radial-gradient(circle at 30% 20%, ${a}, ${b})` }}>
      <svg viewBox="0 0 100 100" className="relative z-[1] h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="92" rx="28" ry="4" fill="#000" opacity=".18" className="pa-shadow" />
        <g className="pa-float">{ART[k](id)}</g>
      </svg>
      <span className="pa-shine" aria-hidden />
    </div>
  );
}

const ART: Record<ProductKey, (id: string) => React.ReactNode> = {
  kurta: () => (
    <g>
      <path d="M36 14 L28 18 L14 34 L22 42 L30 34 L30 86 L70 86 L70 34 L78 42 L86 34 L72 18 L64 14 Q50 24 36 14Z" fill="#be185d" />
      <path d="M36 14 Q50 24 64 14 L60 13 Q50 20 40 13Z" fill="#9d174d" />
      <path d="M50 20 L50 46" stroke="#fde68a" strokeWidth="1.6" />
      {[26, 32, 38].map((y) => <circle key={y} cx="50" cy={y} r="1.3" fill="#fde68a" />)}
      <path d="M30 78 L70 78" stroke="#fde68a" strokeWidth="3" />
      <path d="M30 74 L70 74" stroke="#fde68a" strokeWidth="0.8" strokeDasharray="2 2" />
      {[38, 46, 54, 62].map((x) => <path key={x} d={`M${x} 58 l2 3 l-2 3 l-2 -3z`} fill="#fbcfe8" opacity=".8" />)}
      <path d="M14 34 L22 42" stroke="#fde68a" strokeWidth="2" />
      <path d="M86 34 L78 42" stroke="#fde68a" strokeWidth="2" />
    </g>
  ),
  saree: () => (
    <g>
      <path d="M20 30 Q50 18 80 30 L80 80 Q50 70 20 80Z" fill="#ea580c" />
      <path d="M20 30 Q50 18 80 30 L80 38 Q50 26 20 38Z" fill="#facc15" />
      <path d="M20 72 Q50 62 80 72 L80 80 Q50 70 20 80Z" fill="#facc15" />
      <path d="M20 35 Q50 23 80 35" stroke="#7c2d12" strokeWidth=".8" strokeDasharray="1.5 1.5" fill="none" />
      <path d="M20 76 Q50 66 80 76" stroke="#7c2d12" strokeWidth=".8" strokeDasharray="1.5 1.5" fill="none" />
      {[30, 42, 54, 66].map((x, i) => <circle key={x} cx={x} cy={52 - (i % 2) * 4} r="2.2" fill="#fde68a" />)}
      <path d="M56 30 Q66 50 60 78" stroke="#c2410c" strokeWidth="1.5" fill="none" opacity=".7" />
      <path d="M40 26 Q48 50 42 74" stroke="#c2410c" strokeWidth="1.5" fill="none" opacity=".5" />
    </g>
  ),
  denim: () => (
    <g>
      <path d="M34 16 L22 22 L14 58 L24 60 L28 40 L28 86 L72 86 L72 40 L76 60 L86 58 L78 22 L66 16 L50 24Z" fill="#2563eb" />
      <path d="M34 16 L50 24 L44 34 L38 22Z M66 16 L50 24 L56 34 L62 22Z" fill="#1e40af" />
      <path d="M50 24 L50 86" stroke="#1e3a8a" strokeWidth="1.2" />
      {[38, 50, 62, 74].map((y) => <circle key={y} cx="52.5" cy={y} r="1.3" fill="#fbbf24" />)}
      <rect x="33" y="42" width="11" height="10" rx="1.5" fill="none" stroke="#fbbf24" strokeWidth=".8" strokeDasharray="1.5 1" />
      <rect x="56" y="42" width="11" height="10" rx="1.5" fill="none" stroke="#fbbf24" strokeWidth=".8" strokeDasharray="1.5 1" />
      <path d="M28 80 L72 80" stroke="#fbbf24" strokeWidth=".8" strokeDasharray="1.5 1" />
    </g>
  ),
  sneakers: () => (
    <g>
      <path d="M14 66 Q14 50 26 48 L40 44 Q48 54 60 52 L76 56 Q88 60 88 70 L88 74 L14 74Z" fill="#f9fafb" />
      <path d="M14 70 L88 70 L88 76 Q50 80 14 76Z" fill="#ef4444" />
      <path d="M40 44 Q48 54 60 52" stroke="#9ca3af" strokeWidth="1.5" fill="none" />
      {[44, 49, 54].map((x) => <path key={x} d={`M${x} 47 l4 6`} stroke="#6b7280" strokeWidth="1.4" />)}
      <path d="M62 58 Q72 60 80 66" stroke="#ef4444" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="56" r="2" fill="#d1d5db" />
    </g>
  ),
  tshirt: () => (
    <g>
      <path d="M36 18 L18 28 L24 42 L32 38 L32 84 L68 84 L68 38 L76 42 L82 28 L64 18 Q50 28 36 18Z" fill="#16a34a" />
      <path d="M36 18 Q50 28 64 18" stroke="#14532d" strokeWidth="2" fill="none" />
      <text x="50" y="60" textAnchor="middle" fontSize="9" fontWeight="700" fill="#dcfce7" fontFamily="sans-serif">TQ</text>
    </g>
  ),
  lehenga: () => (
    <g>
      <path d="M38 14 L62 14 L64 38 L36 38Z" fill="#9f1239" />
      <path d="M36 38 L64 38 L86 86 L14 86Z" fill="#e11d48" />
      <path d="M14 86 L86 86 L82 78 L18 78Z" fill="#fbbf24" />
      {[24, 36, 50, 64, 76].map((x) => <circle key={x} cx={x} cy={66} r="1.6" fill="#fde68a" />)}
      <path d="M40 38 L30 78 M50 38 L50 78 M60 38 L70 78" stroke="#be123c" strokeWidth="1" />
    </g>
  ),
  handbag: () => (
    <g>
      <path d="M34 38 Q34 18 50 18 Q66 18 66 38" stroke="#7c2d12" strokeWidth="4" fill="none" />
      <path d="M22 38 L78 38 L84 84 L16 84Z" fill="#c2410c" />
      <path d="M22 38 L78 38 L80 50 L20 50Z" fill="#9a3412" />
      <rect x="45" y="46" width="10" height="8" rx="2" fill="#fbbf24" />
      <path d="M20 76 L80 76" stroke="#fdba74" strokeWidth=".8" strokeDasharray="2 1.5" />
    </g>
  ),
  watch: () => (
    <g>
      <rect x="40" y="8" width="20" height="26" rx="4" fill="#4c1d95" />
      <rect x="40" y="66" width="20" height="26" rx="4" fill="#4c1d95" />
      <circle cx="50" cy="50" r="22" fill="#e5e7eb" />
      <circle cx="50" cy="50" r="18" fill="#1f2937" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="49.4" y="34" width="1.2" height="3" fill="#e5e7eb" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      <path d="M50 50 L50 39" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M50 50 L58 50" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <g className="pa-spin-slow" style={{ transformOrigin: "50px 50px" }}>
        <path d="M50 52 L50 35" stroke="#f472b6" strokeWidth="1" />
      </g>
      <circle cx="50" cy="50" r="1.8" fill="#f472b6" />
      <rect x="72" y="47" width="4" height="6" rx="1" fill="#9ca3af" />
    </g>
  ),
  sunglasses: () => (
    <g>
      <path d="M12 40 L88 40" stroke="#111827" strokeWidth="3" />
      <path d="M14 40 Q14 62 30 62 Q44 62 44 42Z" fill="#0f172a" />
      <path d="M56 42 Q56 62 70 62 Q86 62 86 40Z" fill="#0f172a" />
      <path d="M20 44 L28 44 L22 54Z" fill="#67e8f9" opacity=".5" />
      <path d="M62 44 L70 44 L64 54Z" fill="#67e8f9" opacity=".5" />
      <path d="M44 42 Q50 36 56 42" stroke="#111827" strokeWidth="3" fill="none" />
    </g>
  ),
  necklace: () => (
    <g>
      <path d="M20 22 Q50 80 80 22" stroke="#facc15" strokeWidth="2.4" fill="none" strokeDasharray="3 1.5" />
      <path d="M50 56 L58 66 L50 80 L42 66Z" fill="#dc2626" />
      <path d="M50 56 L54 66 L50 80Z" fill="#fca5a5" opacity=".6" />
      <circle cx="50" cy="54" r="3" fill="#facc15" />
      <circle cx="36" cy="44" r="2" fill="#fde68a" />
      <circle cx="64" cy="44" r="2" fill="#fde68a" />
    </g>
  ),
  helmet: () => (
    <g>
      <path d="M18 62 Q18 22 54 22 Q84 24 84 56 L84 70 L30 70 Q18 70 18 62Z" fill="#dc2626" />
      <path d="M44 40 Q70 34 84 46 L84 60 L48 60 Q40 50 44 40Z" fill="#111827" />
      <path d="M50 44 Q66 40 78 48" stroke="#67e8f9" strokeWidth="2" fill="none" opacity=".7" />
      <path d="M22 54 Q30 40 46 36" stroke="#fff" strokeWidth="3" fill="none" opacity=".6" />
      <rect x="28" y="68" width="56" height="5" rx="2" fill="#7f1d1d" />
    </g>
  ),
  wheel: () => (
    <g>
      <circle cx="50" cy="50" r="38" fill="#111827" />
      <circle cx="50" cy="50" r="27" fill="#d1d5db" />
      <g className="pa-spin" style={{ transformOrigin: "50px 50px" }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <path key={i} d="M47 50 L44 26 L56 26 L53 50Z" fill="#6b7280" transform={`rotate(${i * 72} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="7" fill="#374151" />
      <circle cx="50" cy="50" r="2.5" fill="#f59e0b" />
    </g>
  ),
  gloves: () => (
    <g>
      <path d="M30 86 L30 50 L26 34 Q26 28 31 29 L35 44 L35 22 Q35 16 40 17 L42 42 L44 16 Q45 11 50 12 L51 42 L54 20 Q56 15 60 17 L59 46 L66 36 Q70 32 73 36 L64 60 L64 86Z" fill="#4338ca" />
      <rect x="30" y="76" width="34" height="10" rx="2" fill="#1e1b4b" />
      <path d="M38 56 L56 56" stroke="#a5b4fc" strokeWidth="2" />
    </g>
  ),
  headlight: () => (
    <g>
      <circle cx="50" cy="44" r="26" fill="#fde047" opacity=".25" className="pa-glow" />
      <path d="M38 44 Q38 24 50 24 Q62 24 62 44 Q62 54 56 58 L44 58 Q38 54 38 44Z" fill="#f8fafc" />
      <path d="M44 34 Q50 42 56 34" stroke="#facc15" strokeWidth="1.6" fill="none" />
      <rect x="43" y="58" width="14" height="6" fill="#9ca3af" />
      <rect x="44" y="64" width="12" height="12" rx="1" fill="#4b5563" />
      <path d="M46 68 L54 68 M46 72 L54 72" stroke="#9ca3af" strokeWidth="1" />
    </g>
  ),
};
