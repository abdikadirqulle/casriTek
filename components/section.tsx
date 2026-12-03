import { cn } from "@/lib/utils"

type Tone = "paper" | "surface" | "sunken" | "ink"
type Space = "xs" | "sm" | "md" | "lg" | "xl"

const tones: Record<Tone, string> = {
  paper: "bg-background",
  surface: "bg-surface",
  sunken: "bg-surface-sunken",
  ink: "on-ink bg-background",
}

const spacing: Record<Space, string> = {
  xs: "py-8 sm:py-10",
  sm: "py-10 sm:py-12",
  md: "py-12 sm:py-16",
  lg: "py-16 sm:py-20 lg:py-24",
  xl: "py-20 sm:py-24 lg:py-28",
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

/** A node and a spoke, taken from the logo mark. */
function Spoke({ flip = false }: { flip?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("flex items-center", flip && "flex-row-reverse")}
    >
      <span className="size-1.5 rounded-full bg-brand" />
      <span className="h-px w-7 bg-brand" />
    </span>
  )
}

export function Eyebrow({
  children,
  align = "start",
  className,
}: {
  children: React.ReactNode
  align?: "start" | "center"
  className?: string
}) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3 text-brand-text",
        align === "center" && "justify-center",
        className
      )}
    >
      <Spoke />
      {children}
      {align === "center" ? <Spoke flip /> : null}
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
  const centered = align === "center"
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        centered
          ? "items-center text-center"
          : "lg:flex-row lg:items-end lg:justify-between",
        className
      )}
    >
      <div className={cn(centered ? "max-w-2xl" : "max-w-2xl")}>
        {eyebrow ? (
          <Eyebrow align={align} className="mb-4">
            {eyebrow}
          </Eyebrow>
        ) : null}
        <Heading className="display text-3xl sm:text-4xl lg:text-[2.75rem]">
          {title}
        </Heading>
        {lede ? (
          <p
            className={cn(
              "mt-4 text-lg text-muted-foreground",
              centered ? "mx-auto max-w-xl" : "max-w-xl"
            )}
          >
            {lede}
          </p>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  )
}

/** Square tinted tile that carries an icon at the head of a card. */
export function IconTile({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/[0.12] text-brand-text",
        className
      )}
    >
      {children}
    </span>
  )
}
