const ink = "hsl(var(--ink-900))"
const brand = "hsl(var(--brand))"
const line = "hsl(var(--ink-200))"
const soft = "hsl(var(--ink-100))"

/**
 * About illustration: two people working through a plan at a whiteboard —
 * the stages of a project sketched out between them. Decorative.
 */
export function PlanningSession({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 480"
      fill="none"
      className={className}
      role="img"
      aria-label="Illustration of two colleagues planning a project at a whiteboard"
    >
      <rect x="0" y="16" width="600" height="448" rx="32" fill="hsl(var(--surface-sunken))" />
      <path d="M0 400h600v32a32 32 0 0 1-32 32H32a32 32 0 0 1-32-32z" fill={soft} />

      {/* Whiteboard */}
      <rect x="150" y="56" width="300" height="236" rx="14" fill="hsl(var(--surface))" stroke={line} strokeWidth="2" />
      <rect x="172" y="78" width="96" height="10" rx="5" fill={ink} />
      {/* three stages joined by arrows */}
      <rect x="172" y="108" width="68" height="44" rx="8" fill={soft} />
      <rect x="266" y="108" width="68" height="44" rx="8" fill="hsl(var(--brand) / 0.25)" />
      <rect x="360" y="108" width="68" height="44" rx="8" fill={brand} />
      <path d="M244 130h16m-5-5 5 5-5 5M338 130h16m-5-5 5 5-5 5" stroke="hsl(var(--ink-500))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="184" y="126" width="44" height="6" rx="3" fill="hsl(var(--ink-400))" />
      <rect x="278" y="126" width="44" height="6" rx="3" fill="hsl(var(--brand-text))" />
      <rect x="372" y="126" width="44" height="6" rx="3" fill={ink} />
      {/* checklist */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="182" cy={184 + i * 30} r="9" fill={i < 2 ? brand : "none"} stroke={i < 2 ? "none" : line} strokeWidth="2" />
          {i < 2 ? (
            <path d={`m178 ${184 + i * 30} 3 3 5-6`} stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          ) : null}
          <rect x="202" y={180 + i * 30} width={[120, 96, 108][i]} height="8" rx="4" fill={line} />
        </g>
      ))}
      {/* sticky notes */}
      <rect x="372" y="176" width="52" height="46" rx="6" fill="hsl(var(--brand) / 0.3)" />
      <rect x="380" y="232" width="52" height="40" rx="6" fill={soft} />
      <rect x="382" y="190" width="32" height="5" rx="2.5" fill="hsl(var(--brand-text))" />
      <rect x="382" y="202" width="22" height="5" rx="2.5" fill="hsl(var(--brand-text))" />

      {/* Person on the left, pointing at the board */}
      <g>
        <ellipse cx="96" cy="436" rx="52" ry="8" fill="hsl(var(--ink-300))" opacity="0.6" />
        <rect x="72" y="318" width="22" height="112" rx="9" fill="hsl(var(--ink-700))" />
        <rect x="100" y="318" width="22" height="112" rx="9" fill="hsl(var(--ink-700))" />
        <rect x="64" y="424" width="34" height="12" rx="6" fill={ink} />
        <rect x="98" y="424" width="34" height="12" rx="6" fill={ink} />
        <path d="M60 336V238c0-20 14-32 36-32s36 12 36 32v98z" fill={ink} />
        <path d="M122 232l52-44" stroke={ink} strokeWidth="20" strokeLinecap="round" />
        <circle cx="178" cy="184" r="10" fill="#8A5A3C" />
        <rect x="87" y="186" width="18" height="26" rx="8" fill="#8A5A3C" />
        <circle cx="96" cy="168" r="27" fill="#8A5A3C" />
        <path d="M68 166a28 28 0 0 1 56 0c-8-11-17-14-28-14s-20 3-28 14z" fill={ink} />
      </g>

      {/* Person on the right, holding a tablet */}
      <g>
        <ellipse cx="506" cy="436" rx="56" ry="8" fill="hsl(var(--ink-300))" opacity="0.6" />
        <rect x="484" y="420" width="20" height="14" rx="6" fill={ink} />
        <rect x="510" y="420" width="20" height="14" rx="6" fill={ink} />
        <path d="M470 236c0-20 14-30 36-30s36 10 36 30l16 190h-104z" fill={brand} />
        <path d="M506 124c-22 0-36 16-36 40 0 16 2 30-8 48 14 8 28 10 44 10s30-2 44-10c-10-18-8-32-8-48 0-24-14-40-36-40z" fill={ink} />
        <ellipse cx="506" cy="168" rx="20" ry="24" fill="#A46A45" />
        <path d="M476 240l-22 44" stroke="hsl(var(--brand-strong))" strokeWidth="18" strokeLinecap="round" />
        <rect x="430" y="262" width="50" height="64" rx="8" transform="rotate(-10 455 294)" fill={ink} />
        <rect x="438" y="272" width="34" height="5" rx="2.5" transform="rotate(-10 455 294)" fill="hsl(var(--ink-500))" />
        <rect x="438" y="284" width="24" height="5" rx="2.5" transform="rotate(-10 455 294)" fill={brand} />
        <circle cx="458" cy="300" r="9" fill="#A46A45" />
      </g>

      {/* Plant */}
      <g>
        <path d="M560 360c-10-14-8-30 2-38 6 12 8 26-2 38zM568 362c2-16 12-28 26-30-2 14-10 26-26 30z" fill="#4F7A64" />
        <rect x="552" y="362" width="26" height="40" rx="6" fill="hsl(var(--ink-700))" />
      </g>
    </svg>
  )
}
