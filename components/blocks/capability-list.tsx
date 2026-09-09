import { Icon, type IconName } from "@/components/icon"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

export type CapabilityItem = {
  icon: IconName
  title: string
  body: string
}

/**
 * Icon + short label + one line. The workhorse for turning prose into
 * something scannable. Columns default to a hairline-separated grid.
 */
export function CapabilityList({
  items,
  columns = 2,
  className,
}: {
  items: readonly CapabilityItem[]
  columns?: 2 | 3 | 4
  className?: string
}) {
  return (
    <ul
      className={cn(
        "grid gap-px overflow-hidden rounded-lg border border-border bg-border",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.title}
          delay={Math.min(i, 5) * 50}
          className="bg-background p-5 sm:p-6"
        >
          <Icon name={item.icon} className="size-5 text-brand-text" />
          <h3 className="mt-3.5 font-medium text-foreground">{item.title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{item.body}</p>
        </Reveal>
      ))}
    </ul>
  )
}

/** Compact icon rows — denser than CapabilityList, for lists of audiences. */
export function IconRows({
  items,
  className,
}: {
  items: readonly CapabilityItem[]
  className?: string
}) {
  return (
    <ul className={cn("border-t border-border", className)}>
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.title}
          delay={Math.min(i, 5) * 50}
          className="flex items-start gap-4 border-b border-border py-4"
        >
          <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-brand-text" />
          <div className="min-w-0">
            <h3 className="font-medium leading-tight text-foreground">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}
