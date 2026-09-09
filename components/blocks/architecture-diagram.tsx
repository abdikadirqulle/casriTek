import { Icon, type IconName } from "@/components/icon"
import { cn } from "@/lib/utils"

const layers: {
  label: string
  nodes: { name: string; icon?: IconName }[]
}[] = [
  {
    label: "Who it serves",
    nodes: [
      { name: "Ministries", icon: "government" },
      { name: "NGOs", icon: "ngo" },
      { name: "Institutions", icon: "education" },
      { name: "Businesses", icon: "business" },
    ],
  },
  {
    label: "What we build",
    nodes: [
      { name: "Case & record systems" },
      { name: "Planning & reporting" },
      { name: "Public websites" },
    ],
  },
  {
    label: "What it runs on",
    nodes: [
      { name: "On-premise" },
      { name: "Intranet" },
      { name: "Cloud" },
    ],
  },
]

/**
 * A stacked schematic of how an engagement is layered — audience, system,
 * infrastructure. Communicates the shape of the work at a glance; deliberately
 * abstract, and asserts nothing about a specific project.
 */
export function ArchitectureDiagram({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-lg border border-border bg-surface-sunken p-5 sm:p-6",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5] [background-image:linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] [background-size:32px_32px]"
      />

      <ol className="space-y-3">
        {layers.map((layer, li) => (
          <li key={layer.label}>
            <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
              {layer.label}
            </p>
            <div
              className={cn(
                "mt-2 grid gap-2",
                layer.nodes.length === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
              )}
            >
              {layer.nodes.map((node) => (
                <div
                  key={node.name}
                  className={cn(
                    "flex min-h-[54px] flex-col justify-center gap-1.5 rounded-md border px-3 py-2.5",
                    li === 1
                      ? "border-brand/35 bg-brand/[0.07]"
                      : "border-border bg-surface"
                  )}
                >
                  {node.icon ? (
                    <Icon
                      name={node.icon}
                      className="size-4 text-muted-foreground"
                    />
                  ) : null}
                  <span className="text-xs font-medium leading-tight text-foreground">
                    {node.name}
                  </span>
                </div>
              ))}
            </div>

            {li < layers.length - 1 ? (
              <div
                aria-hidden="true"
                className="mx-auto mt-3 flex h-4 w-full items-center justify-center"
              >
                <svg viewBox="0 0 24 16" className="h-4 w-4 text-ink-300" fill="none">
                  <path
                    d="M12 1v10M8 8l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}
