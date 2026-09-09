import { cn } from "@/lib/utils"

type Variant = "records" | "planning" | "custody" | "civic" | "product" | "ledger"

/**
 * Stands in for a product screenshot on engagements whose screens are not
 * published. Deliberately abstract: a schematic of the system's shape, never a
 * mock interface, so nothing here can be mistaken for a claim about the build.
 */
/**
 * Deterministic per-project variation. Two projects sharing a variant would
 * otherwise render byte-identical schematics side by side, which reads as a
 * rendering fault. Seeded from the slug so server and client always agree.
 */
function makeRng(seed: string) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h ^= h << 13
    h ^= h >>> 17
    h ^= h << 5
    return ((h >>> 0) % 1000) / 1000
  }
}

export function SystemPlate({
  variant = "records",
  seed = "",
  label,
  title,
  className,
  size = "lg",
}: {
  variant?: Variant
  seed?: string
  label?: string
  title?: string
  className?: string
  size?: "sm" | "lg"
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-lg border border-ink-800 bg-ink-950",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_0%,hsl(var(--ink-900))_0%,hsl(var(--ink-950))_60%)]"
      />
      <Schematic variant={variant} seed={seed} />

      {(label || title) && (
        <div
          className={cn(
            "relative flex h-full flex-col justify-end",
            size === "lg" ? "p-7 sm:p-10" : "p-6"
          )}
        >
          {/* Scrim so the caption stays legible over the linework. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-950 via-ink-950/85 to-transparent"
          />
          <div className="relative">
          {label ? (
            <p className="eyebrow text-brand">{label}</p>
          ) : null}
          {title ? (
            <p
              className={cn(
                "display mt-3 text-ink-50",
                size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl"
              )}
            >
              {title}
            </p>
          ) : null}
          </div>
        </div>
      )}
    </div>
  )
}

function Schematic({ variant, seed }: { variant: Variant; seed: string }) {
  const rnd = makeRng(seed || variant)
  const common = {
    "aria-hidden": true as const,
    className:
      "pointer-events-none absolute inset-0 h-full w-full text-ink-500",
    preserveAspectRatio: "xMidYMid slice" as const,
    fill: "none" as const,
  }

  if (variant === "custody") {
    // Ledger: register rows resolving into structured records.
    return (
      <svg {...common} viewBox="0 0 800 500">
        <g stroke="currentColor" strokeWidth="1" opacity="0.35">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1="60" y1={40 + i * 40} x2="740" y2={40 + i * 40} />
          ))}
          <line x1="140" y1="40" x2="140" y2="440" />
          <line x1="420" y1="40" x2="420" y2="440" />
          <line x1="600" y1="40" x2="600" y2="440" />
        </g>
        <g opacity="0.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              x="160"
              y={54 + i * 40}
              width={80 + Math.round(rnd() * 190)}
              height="10"
              rx="2"
              fill="currentColor"
            />
          ))}
        </g>
        <g opacity="0.75">
          {Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              x="80"
              y={54 + i * 40}
              width="34"
              height="10"
              rx="2"
              fill="currentColor"
            />
          ))}
        </g>
        <rect
          x="620"
          y="134"
          width="70"
          height="10"
          rx="5"
          fill="hsl(var(--brand))"
          opacity="0.9"
        />
        <rect
          x="620"
          y="294"
          width="46"
          height="10"
          rx="5"
          fill="hsl(var(--brand))"
          opacity="0.55"
        />
      </svg>
    )
  }

  if (variant === "civic") {
    // Civic: a published information architecture — masthead, sections, index.
    return (
      <svg {...common} viewBox="0 0 800 500">
        <g stroke="currentColor" strokeWidth="1" opacity="0.28">
          <rect x="60" y="40" width="680" height="400" />
          <line x1="60" y1="122" x2="740" y2="122" />
          <line x1="60" y1="300" x2="740" y2="300" />
          <line x1="60" y1="370" x2="740" y2="370" />
          <line x1="230" y1="300" x2="230" y2="440" />
          <line x1="400" y1="300" x2="400" y2="440" />
          <line x1="570" y1="300" x2="570" y2="440" />
        </g>

        {/* Masthead: an institutional crest block and navigation ticks. */}
        <g opacity="0.9">
          <rect x="88" y="62" width="38" height="38" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M107 70v22M98 81h18" stroke="hsl(var(--brand))" strokeWidth="1.5" />
        </g>
        <g stroke="currentColor" strokeWidth="1.5" opacity="0.6">
          <path d="M560 81h44M624 81h44M688 81h32" />
        </g>

        {/* Lead statement, rendered as measured rules rather than filled bars. */}
        <g stroke="currentColor" strokeWidth="2.5" opacity="0.75">
          <path d={`M96 168h${240 + Math.round(rnd() * 100)}`} />
          <path d={`M96 200h${180 + Math.round(rnd() * 100)}`} />
        </g>
        <g stroke="currentColor" strokeWidth="1" opacity="0.4">
          <path d={`M96 238h${150 + Math.round(rnd() * 80)}M96 258h${170 + Math.round(rnd() * 80)}M96 278h${110 + Math.round(rnd() * 80)}`} />
        </g>
        <path d="M96 138h58" stroke="hsl(var(--brand))" strokeWidth="3" />

        {/* Right-hand index of published items. */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.45">
          <path d={`M470 166h${140 + Math.round(rnd() * 70)}M470 196h${120 + Math.round(rnd() * 70)}M470 226h${140 + Math.round(rnd() * 70)}M470 256h${100 + Math.round(rnd() * 70)}`} />
        </g>
        <g fill="currentColor" opacity="0.3">
          <circle cx="456" cy="166" r="2.5" />
          <circle cx="456" cy="196" r="2.5" />
          <circle cx="456" cy="226" r="2.5" />
          <circle cx="456" cy="256" r="2.5" />
        </g>

        {/* Service tiles along the base. */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.5">
          {[104, 274, 444, 614].map((x, i) => (
            <g key={i}>
              <path d={`M${x} 336h${76 - i * 6}`} />
              <path d={`M${x} 402h96`} opacity="0.55" />
              <path d={`M${x} 418h62`} opacity="0.35" />
            </g>
          ))}
        </g>
      </svg>
    )
  }

  if (variant === "planning") {
    // Planning: a year of activities laid out against a plan.
    return (
      <svg {...common} viewBox="0 0 800 500">
        <g stroke="currentColor" strokeWidth="1" opacity="0.3">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1={60 + i * 57} y1="40" x2={60 + i * 57} y2="440" />
          ))}
          <line x1="60" y1="96" x2="744" y2="96" />
        </g>
        {/* Quarter ticks along the top axis. */}
        <g fill="currentColor" opacity="0.5">
          {[0, 3, 6, 9].map((q, i) => (
            <rect key={i} x={70 + q * 57} y="66" width="30" height="7" rx="2" />
          ))}
        </g>
        {/* Activity bars scheduled across the plan. */}
        {Array.from({ length: 7 }, (_, i) => {
          const x = 60 + Math.round(rnd() * 7) * 57
          const w = Math.max(114, Math.round(rnd() * 6 + 2) * 57)
          return { y: 138 + i * 44, x, w: Math.min(w, 744 - x) }
        }).map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={b.y}
            width={b.w}
            height="14"
            rx="7"
            fill={i === 4 ? "hsl(var(--brand))" : "currentColor"}
            opacity={i === 4 ? 0.95 : 0.4 + (i % 3) * 0.12}
          />
        ))}
        {/* Today marker. */}
        <line
          x1="459"
          y1="112"
          x2="459"
          y2="440"
          stroke="hsl(var(--brand))"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          opacity="0.8"
        />
      </svg>
    )
  }

  if (variant === "ledger") {
    // Ledger: double-entry columns balancing out to a total.
    return (
      <svg {...common} viewBox="0 0 800 500">
        <g stroke="currentColor" strokeWidth="1" opacity="0.3">
          <rect x="60" y="40" width="680" height="400" />
          <line x1="60" y1="96" x2="740" y2="96" />
          <line x1="60" y1="384" x2="740" y2="384" />
          <line x1="430" y1="40" x2="430" y2="440" />
          <line x1="585" y1="40" x2="585" y2="440" />
        </g>
        <g fill="currentColor">
          {Array.from({ length: 7 }).map((_, i) => (
            <g key={i} opacity={0.34 + (i % 3) * 0.1}>
              <rect x="86" y={124 + i * 36} width={120 + Math.round(rnd() * 160)} height="9" rx="2" />
              <rect x={456 + Math.round(rnd() * 40)} y={124 + i * 36} width={54 + Math.round(rnd() * 30)} height="9" rx="2" />
              <rect x={611 + Math.round(rnd() * 34)} y={124 + i * 36} width={50 + Math.round(rnd() * 28)} height="9" rx="2" />
            </g>
          ))}
        </g>
        {/* Balancing totals. */}
        <g>
          <rect x="86" y="404" width="96" height="10" rx="2" fill="currentColor" opacity="0.6" />
          <rect x="470" y="404" width="86" height="10" rx="5" fill="hsl(var(--brand))" opacity="0.9" />
          <rect x="625" y="404" width="86" height="10" rx="5" fill="hsl(var(--brand))" opacity="0.55" />
        </g>
        <g fill="currentColor" opacity="0.55">
          <rect x="86" y="66" width="86" height="8" rx="2" />
          <rect x="456" y="66" width="60" height="8" rx="2" />
          <rect x="611" y="66" width="60" height="8" rx="2" />
        </g>
      </svg>
    )
  }

  if (variant === "product") {
    // Product: an application surface — a chart, metrics and a list.
    return (
      <svg {...common} viewBox="0 0 800 500">
        <g stroke="currentColor" strokeWidth="1" opacity="0.3">
          <rect x="60" y="40" width="680" height="400" />
          <line x1="60" y1="106" x2="740" y2="106" />
          <line x1="470" y1="106" x2="470" y2="440" />
          <line x1="470" y1="272" x2="740" y2="272" />
        </g>
        {/* Trend line with plotted points. */}
        {(() => {
          const pts = Array.from({ length: 7 }, (_, i) => [
            100 + i * 52,
            250 - i * 12 - Math.round(rnd() * 46),
          ])
          return (
            <>
              <path
                d={pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ")}
                stroke="hsl(var(--brand))"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g fill="hsl(var(--brand))" opacity="0.9">
                {pts
                  .filter((_, i) => i % 2 === 0)
                  .map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="4" />
                  ))}
              </g>
            </>
          )
        })()}
        {/* Column series beneath the trend. */}
        <g fill="currentColor" opacity="0.35">
          {Array.from({ length: 7 }, () => 44 + Math.round(rnd() * 100)).map((h, i) => (
            <rect key={i} x={88 + i * 52} y={396 - h} width="26" height={h} rx="3" />
          ))}
        </g>
        <line x1="88" y1="396" x2="424" y2="396" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        {/* Metric tiles and list on the right. */}
        <g fill="currentColor">
          <rect x="500" y="140" width="72" height="14" rx="3" opacity="0.65" />
          <rect x="500" y="166" width={100 + Math.round(rnd() * 60)} height="9" rx="2" opacity="0.32" />
          <rect x="500" y="196" width="52" height="14" rx="3" opacity="0.65" />
          <rect x="500" y="222" width={92 + Math.round(rnd() * 60)} height="9" rx="2" opacity="0.32" />
          {Array.from({ length: 4 }).map((_, i) => (
            <g key={i} opacity="0.4">
              <circle cx="508" cy={312 + i * 32} r="5" />
              <rect x="526" y={307 + i * 32} width={90 + Math.round(rnd() * 90)} height="9" rx="2" />
            </g>
          ))}
        </g>
        <rect x="86" y="66" width="96" height="10" rx="2" fill="hsl(var(--brand))" opacity="0.85" />
      </svg>
    )
  }

  // records — a case or record moving through stages, with branching sub-records.
  return (
    <svg {...common} viewBox="0 0 800 500">
      <g stroke="currentColor" strokeWidth="1" opacity="0.3">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={80 + i * 80} y1="30" x2={80 + i * 80} y2="470" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h${i}`} x1="40" y1={70 + i * 80} x2="760" y2={70 + i * 80} />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="1.5" opacity="0.85">
        <path d="M120 390 H240 V310 H400 V230 H560 V150 H700" />
        <path d="M240 310 V230 H320" opacity="0.4" />
        <path d="M400 230 V150 H480" opacity="0.4" />
        <path d="M560 150 V310 H640" opacity="0.4" />
      </g>
      <g>
        {[
          [120, 390],
          [240, 310],
          [400, 230],
          [560, 150],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill="hsl(var(--ink-950))" stroke="currentColor" strokeWidth="1.5" />
        ))}
        <circle cx="700" cy="150" r="8" fill="hsl(var(--brand))" />
      </g>
      <g fill="currentColor" opacity="0.45">
        {[
          [320, 230],
          [480, 150],
          [640, 310],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y - 5} width={32 + Math.round(rnd() * 34)} height="10" rx="2" />
        ))}
      </g>
    </svg>
  )
}
