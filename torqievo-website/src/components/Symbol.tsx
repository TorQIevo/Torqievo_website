import { BLADES } from "./symbol-paths";

type Props = {
  className?: string;
  /** "dark" = for dark backgrounds (default), "mono" = one colour using currentColor */
  variant?: "dark" | "mono";
  title?: string;
  bladeClassName?: string;
  chevronClassName?: string;
  animated?: boolean;
};

/** The TORQIEVO "Opening Strength" symbol (iris × shield), drawn inline as SVG. */
export function Symbol({ className, variant = "dark", title = "TORQIEVO", bladeClassName, chevronClassName, animated }: Props) {
  const mono = variant === "mono";
  return (
    <svg viewBox="22 18 156 168" className={className} role="img" aria-label={title}>
      {BLADES.map((b, i) => (
        <path
          key={i}
          d={b.d}
          fill={mono ? "currentColor" : b.fill}
          className={bladeClassName}
          style={animated ? { animationDelay: `${0.08 + i * 0.07}s` } : undefined}
        />
      ))}
      <polyline
        points="80,118 100,98 120,118"
        fill="none"
        stroke={mono ? "currentColor" : "#F2E9FF"}
        strokeWidth="9"
        className={chevronClassName}
        style={animated ? { animationDelay: "0.7s" } : undefined}
      />
      <polyline
        points="86,97 100,83 114,97"
        fill="none"
        stroke={mono ? "currentColor" : "#9D71E8"}
        strokeWidth="7"
        className={chevronClassName}
        style={animated ? { animationDelay: "0.82s" } : undefined}
      />
    </svg>
  );
}

/** Text wordmark with the highlighted QI (Montserrat, matching the brand kit). */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`font-display tracking-[0.3em] ${className ?? ""}`} style={{ fontWeight: 450 }} aria-label="TORQIEVO">
      TOR<span className="text-bright">Q</span>
      <span className="text-royal">I</span>EVO
    </span>
  );
}
