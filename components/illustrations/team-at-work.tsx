const ink = "hsl(var(--ink-900))"
const brand = "hsl(var(--brand))"
const line = "hsl(var(--ink-200))"
const soft = "hsl(var(--ink-100))"
const skin = ["#8A5A3C", "#A46A45", "#6E4530"]

/** A person seated behind the desk, head and shoulders above an open laptop. */
function Seated({
  x,
  tone,
  top,
  hair,
  lid,
}: {
  x: number
  tone: string
  top: string
  hair: "short" | "scarf" | "flat"
  lid: string
}) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* chair back */}
      <rect x="-40" y="262" width="80" height="96" rx="16" fill="hsl(var(--ink-300))" />
      {/* shoulders */}
      <path d="M-50 362v-34c0-22 16-36 38-36h24c22 0 38 14 38 36v34z" fill={top} />
      <rect x="-10" y="268" width="20" height="30" rx="8" fill={tone} />
      {hair === "scarf" ? (
        <>
          <path
            d="M0 204c-24 0-40 18-40 44 0 16 4 30-6 48 14 6 30 8 46 8s32-2 46-8c-10-18-6-32-6-48 0-26-16-44-40-44z"
            fill={brand}
          />
          <ellipse cx="0" cy="250" rx="22" ry="26" fill={tone} />
        </>
      ) : (
        <>
          <circle cx="0" cy="246" r="30" fill={tone} />
          {hair === "short" ? (
            <path d="M-31 244a31 31 0 0 1 62 0c-8-12-18-16-31-16s-23 4-31 16z" fill={ink} />
          ) : (
            <path d="M-31 240v-8c0-12 10-20 31-20s31 8 31 20v8c-6-8-16-10-31-10s-25 2-31 10z" fill={ink} />
          )}
        </>
      )}
      {/* laptop */}
      <rect x="-56" y="304" width="112" height="60" rx="8" fill={lid} />
      <circle cx="0" cy="334" r="6" fill={lid === ink ? brand : ink} opacity="0.9" />
      <rect x="-66" y="360" width="132" height="8" rx="4" fill="hsl(var(--ink-400))" />
    </g>
  )
}

/**
 * Hero illustration: three people at a shared desk, a site on the wall screen
 * and the board that tracks the work. Decorative — it depicts no real person.
 */
export function TeamAtWork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 500"
      fill="none"
      className={className}
      role="img"
      aria-label="Illustration of a team working together at a shared desk"
    >
      <rect x="0" y="24" width="640" height="452" rx="32" fill="hsl(var(--surface-sunken))" />
      <path d="M0 404h640v40a32 32 0 0 1-32 32H32a32 32 0 0 1-32-32z" fill={soft} />

      {/* Wall screen: a website being built */}
      <g>
        <rect x="56" y="60" width="318" height="186" rx="14" fill="hsl(var(--surface))" stroke={line} strokeWidth="2" />
        <path d="M56 74a14 14 0 0 1 14-14h290a14 14 0 0 1 14 14v12H56z" fill={ink} />
        <circle cx="74" cy="73" r="3.5" fill="hsl(var(--ink-500))" />
        <circle cx="86" cy="73" r="3.5" fill="hsl(var(--ink-500))" />
        <circle cx="98" cy="73" r="3.5" fill={brand} />
        <rect x="78" y="108" width="120" height="13" rx="6.5" fill={ink} />
        <rect x="78" y="129" width="88" height="13" rx="6.5" fill={brand} />
        <rect x="78" y="156" width="132" height="6" rx="3" fill={line} />
        <rect x="78" y="169" width="108" height="6" rx="3" fill={line} />
        <rect x="78" y="192" width="62" height="22" rx="6" fill={brand} />
        <rect x="148" y="192" width="54" height="22" rx="6" stroke={line} strokeWidth="2" />
        <rect x="232" y="104" width="122" height="118" rx="10" fill="hsl(var(--brand) / 0.14)" />
        <rect x="250" y="176" width="16" height="30" rx="4" fill="hsl(var(--brand) / 0.45)" />
        <rect x="274" y="156" width="16" height="50" rx="4" fill="hsl(var(--brand) / 0.7)" />
        <rect x="298" y="138" width="16" height="68" rx="4" fill={brand} />
        <rect x="322" y="122" width="16" height="84" rx="4" fill={ink} />
      </g>

      {/* Task board */}
      <g>
        <rect x="402" y="60" width="184" height="186" rx="14" fill="hsl(var(--surface))" stroke={line} strokeWidth="2" />
        {[0, 1, 2].map((c) => (
          <rect key={c} x={418 + c * 54} y="78" width="34" height="6" rx="3" fill="hsl(var(--ink-400))" />
        ))}
        <rect x="418" y="96" width="44" height="30" rx="6" fill={soft} />
        <rect x="418" y="132" width="44" height="30" rx="6" fill={soft} />
        <rect x="418" y="168" width="44" height="30" rx="6" fill="hsl(var(--brand) / 0.3)" />
        <rect x="472" y="96" width="44" height="30" rx="6" fill={brand} />
        <rect x="472" y="132" width="44" height="30" rx="6" fill={soft} />
        <rect x="526" y="96" width="44" height="30" rx="6" fill={ink} />
        <rect x="526" y="132" width="44" height="30" rx="6" fill={ink} />
        <rect x="526" y="168" width="44" height="30" rx="6" fill={ink} />
        <path d="m541 111 5 5 9-10M541 147l5 5 9-10M541 183l5 5 9-10" stroke="hsl(var(--surface))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <Seated x={150} tone={skin[0]} top={ink} hair="short" lid="hsl(var(--ink-200))" />
      <Seated x={320} tone={skin[1]} top="hsl(var(--ink-700))" hair="scarf" lid={ink} />
      <Seated x={490} tone={skin[2]} top="hsl(var(--surface))" hair="flat" lid="hsl(var(--ink-200))" />

      {/* Desk */}
      <rect x="28" y="366" width="584" height="18" rx="9" fill={ink} />
      <rect x="64" y="384" width="12" height="70" rx="4" fill="hsl(var(--ink-700))" />
      <rect x="564" y="384" width="12" height="70" rx="4" fill="hsl(var(--ink-700))" />

      {/* Mug and plant on the desk */}
      <rect x="226" y="344" width="18" height="22" rx="4" fill="hsl(var(--surface))" stroke={line} strokeWidth="2" />
      <path d="M244 350h4a5 5 0 0 1 0 10h-4" stroke={line} strokeWidth="2" />
      <g>
        <path d="M400 330c-10-14-8-30 2-38 6 12 8 26-2 38zM408 332c2-16 12-28 26-30-2 14-10 26-26 30zM398 334c-14-2-24-12-26-24 12 0 22 8 26 24z" fill="#4F7A64" />
        <rect x="390" y="334" width="26" height="32" rx="6" fill={brand} />
      </g>

      {/* Conversation cues */}
      <g>
        <rect x="186" y="196" width="62" height="36" rx="12" fill={ink} />
        <path d="M200 230l-6 14 18-12z" fill={ink} />
        <circle cx="205" cy="214" r="3.5" fill="hsl(var(--surface))" />
        <circle cx="217" cy="214" r="3.5" fill="hsl(var(--surface))" />
        <circle cx="229" cy="214" r="3.5" fill={brand} />
      </g>
      <g>
        <circle cx="548" cy="268" r="18" fill={brand} />
        <path d="m540 268 6 6 11-12" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
