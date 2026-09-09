import { cn } from "@/lib/utils"

type Tone = "paper" | "surface" | "sunken" | "ink"
type Space = "sm" | "md" | "lg" | "xl"

const tones: Record<Tone, string> = {
  paper: "bg-background",
  surface: "bg-surface",
  sunken: "bg-surface-sunken",
  ink: "on-ink bg-background",
}

const spacing: Record<Space, string> = {
  sm: "py-14 sm:py-16",
  md: "py-16 sm:py-20 lg:py-24",
  lg: "py-20 sm:py-28 lg:py-32",
  xl: "py-24 sm:py-32 lg:py-40",
}

export function Section({
  tone = "paper",
  space = "lg",
  rule = false,
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"section"> & {
  tone?: Tone
  space?: Space
  /** Hairline rule along the top edge — used to separate same-tone sections. */
  rule?: boolean
}) {
  return (
    <section
      className={cn(
        tones[tone],
        spacing[space],
        rule && "border-t border-border",
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
}

export function Container({
  size = "default",
  className,
  children,
}: {
  size?: "default" | "wide" | "narrow"
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        size === "default" && "max-w-[80rem]",
        size === "wide" && "max-w-wide",
        size === "narrow" && "max-w-3xl",
        className
      )}
    >
      {children}
    </div>
  )
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p className={cn("eyebrow text-brand", className)}>
      <span className="sr-only">Section: </span>
      {children}
    </p>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "start",
  as: Heading = "h2",
  actions,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  lede?: React.ReactNode
  align?: "start" | "center"
  as?: "h1" | "h2" | "h3"
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
        align === "center" && "lg:flex-col lg:items-center",
        className
      )}
    >
      <div
        className={cn(
          "max-w-2xl",
          align === "center" && "mx-auto text-center"
        )}
      >
        {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
        <Heading className="display text-4xl sm:text-5xl lg:text-6xl">
          {title}
        </Heading>
        {lede ? (
          <p className="mt-5 text-lg text-muted-foreground sm:text-xl">{lede}</p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  )
}
