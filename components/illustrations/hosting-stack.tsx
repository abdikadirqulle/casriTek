const fg = "hsl(var(--foreground))"
const brand = "hsl(var(--brand))"
const surface = "hsl(var(--surface))"
const line = "hsl(var(--border-strong))"
const soft = "hsl(var(--border))"

/**
 * Domain & hosting illustration: a globe on a dashed orbit, a cloud and a
 * server rack, joined by the logo's node-and-spoke lines. Decorative.
 */
export function HostingStack({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 420"
      fill="none"
      className={className}
      role="img"
      aria-label="Illustration of a globe, a cloud and a server rack connected together"
    >
      {/* Connections */}
      <g stroke={brand} strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" className="anim-dash">
        <path d="M252 168C300 120 340 110 372 118" />
        <path d="M268 262C320 262 340 268 372 282" />
        <path d="M448 162v58" />
      </g>

      {/* Globe */}
      <g>
        <circle cx="180" cy="220" r="112" fill={surface} stroke={line} strokeWidth="2" />
        <ellipse cx="180" cy="220" rx="48" ry="112" stroke={soft} strokeWidth="2" />
        <ellipse cx="180" cy="220" rx="88" ry="112" stroke={soft} strokeWidth="2" />
        <path d="M180 108v224M68 220h224" stroke={soft} strokeWidth="2" />
        <path d="M84 166h192M84 274h192" stroke={soft} strokeWidth="2" />
        {/* hub and spokes on the globe */}
        <path d="M180 220 132 166M180 220l72-52M180 220l88 42M180 220l-28 82" stroke={fg} strokeWidth="2" strokeLinecap="round" />
        <circle cx="132" cy="166" r="9" fill={surface} stroke={fg} strokeWidth="2" />
        <circle cx="252" cy="168" r="8" fill={brand} />
        <circle cx="268" cy="262" r="8" fill={brand} />
        <circle cx="152" cy="302" r="10" fill={surface} stroke={fg} strokeWidth="2" />
        <circle cx="180" cy="220" r="16" fill={brand} />
        <circle cx="180" cy="220" r="5" fill={fg} />
      </g>

      {/* Orbit with a moving node */}
      <g transform="rotate(-14 180 220)">
        <ellipse cx="180" cy="220" rx="160" ry="44" stroke={fg} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 7" />
        <circle r="6" fill={brand}>
          <animateMotion dur="14s" repeatCount="indefinite" path="M340 220a160 44 0 1 1-320 0a160 44 0 1 1 320 0" />
        </circle>
      </g>

      {/* Domain pill */}
      <g className="anim-float" style={{ animationDelay: "-2s" }}>
        <rect x="40" y="44" width="176" height="40" rx="20" fill={surface} stroke={line} strokeWidth="2" />
        <rect x="54" y="56" width="16" height="14" rx="3" fill={brand} />
        <path d="M58 57v-3a4 4 0 0 1 8 0v3" stroke={fg} strokeWidth="2" />
        <rect x="80" y="60" width="62" height="7" rx="3.5" fill={fg} />
        <rect x="148" y="60" width="34" height="7" rx="3.5" fill="hsl(var(--brand-text))" />
      </g>

      {/* Cloud */}
      <g className="anim-float">
        <path
          d="M392 150h112a34 34 0 0 0 0-68 48 48 0 0 0-92-12 38 38 0 0 0-20 80z"
          fill={surface}
          stroke={line}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M448 136v-36m-14 14 14-14 14 14" stroke={brand} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Server rack */}
      <g>
        <rect x="372" y="220" width="152" height="156" rx="14" fill={fg} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="386" y={234 + i * 46} width="124" height="36" rx="7" fill={surface} fillOpacity="0.1" />
            <rect x="398" y={249 + i * 46} width="56" height="6" rx="3" fill={surface} fillOpacity="0.35" />
            <circle
              cx="482"
              cy={252 + i * 46}
              r="5"
              fill={brand}
              className="anim-blink"
              style={{ animationDelay: `${i * 0.6}s` }}
            />
            <circle cx="496" cy={252 + i * 46} r="5" fill={surface} fillOpacity="0.35" />
          </g>
        ))}
      </g>
      <ellipse cx="448" cy="390" rx="92" ry="8" fill={fg} fillOpacity="0.08" />
    </svg>
  )
}
