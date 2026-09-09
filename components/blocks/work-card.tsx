import Link from "next/link"
import { cn } from "@/lib/utils"
import { BrowserFrame } from "@/components/browser-frame"
import { SystemPlate } from "@/components/system-plate"
import { getCoverImage } from "@/lib/work-assets"
import type { CaseStudy } from "@/content/work"

/** Falls back to the schematic plate whenever no cover image has been supplied. */
async function CardVisual({
  item,
  priority = false,
  sizes,
  className,
}: {
  item: CaseStudy
  priority?: boolean
  sizes: string
  className?: string
}) {
  const image = await getCoverImage(item.slug)

  if (image) {
    return (
      <BrowserFrame
        src={image.src}
        alt={`${item.client} — ${item.title}`}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes}
        className={className}
      />
    )
  }

  return (
    <SystemPlate
      variant={item.plate}
      seed={item.slug}
      className={cn("aspect-[16/10]", className)}
    />
  )
}

/** Featured tier — full width, alternating sides. */
export async function WorkCardFeatured({
  item,
  index,
  priority = false,
}: {
  item: CaseStudy
  index: number
  priority?: boolean
}) {
  const reversed = index % 2 === 1

  return (
    <article className="group relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
      <div className={cn("lg:col-span-7", reversed && "lg:order-2")}>
        <CardVisual
          item={item}
          priority={priority}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="transition-shadow duration-300 group-hover:shadow-frame-lg"
        />
      </div>

      <div className={cn("lg:col-span-5", reversed && "lg:order-1")}>
        <p className="eyebrow text-brand-text">
          {item.client === item.title ? (item.category ?? "Project") : item.client}
        </p>
        <h3 className="mt-3 text-2xl font-medium leading-snug sm:text-[1.75rem]">
          <Link
            href={`/work/${item.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-3 text-muted-foreground">{item.summary}</p>

        {item.category || item.sector || item.year ? (
          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4">
            {item.category ? <Fact label="Discipline" value={item.category} /> : null}
            {item.sector ? <Fact label="Sector" value={item.sector} /> : null}
            {item.year ? <Fact label="Year" value={item.year} /> : null}
          </dl>
        ) : null}

        <p className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-foreground transition-colors group-hover:text-brand-text">
          <span className="border-b border-current/25 pb-0.5">View project</span>
          <Arrow />
        </p>
      </div>
    </article>
  )
}

/** Medium tier — two or three up, image leading. */
export async function WorkCardStandard({ item }: { item: CaseStudy }) {
  return (
    <article className="group relative flex flex-col">
      <CardVisual
        item={item}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="transition-shadow duration-300 group-hover:shadow-frame-lg"
      />
      <div className="mt-4">
        <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
          {[
            item.client === item.title ? null : (item.clientShort ?? item.client),
            item.category,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h3 className="mt-2 text-xl font-medium leading-snug sm:text-2xl">
          <Link
            href={`/work/${item.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm text-muted-foreground">{item.summary}</p>
      </div>
    </article>
  )
}

/** Compact tier — a dense list row, no imagery. */
export function WorkRow({ item }: { item: CaseStudy }) {
  return (
    <article className="group relative border-b border-border">
      <Link
        href={`/work/${item.slug}`}
        className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-8"
      >
        <h3 className="font-medium text-foreground transition-colors group-hover:text-brand-text sm:col-span-4">
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground sm:col-span-6">{item.summary}</p>
        <span className="hidden justify-end sm:col-span-2 sm:flex">
          <Arrow className="text-muted-foreground transition-colors group-hover:text-brand-text" />
        </span>
      </Link>
    </article>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
    </div>
  )
}

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={cn(
        "size-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1",
        className
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}
