import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Building2, Tag } from "lucide-react"
import { SystemPlate } from "@/components/system-plate"
import { getCoverImage } from "@/lib/work-assets"
import type { CaseStudy } from "@/content/work"

/**
 * The one project card used everywhere: cover on top with the discipline
 * pinned to it, then who it was for, what it is, and the sector.
 * Falls back to the schematic plate when no cover image has been supplied.
 */
export async function ProjectCard({
  item,
  priority = false,
  sizes = "(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw",
}: {
  item: CaseStudy
  priority?: boolean
  sizes?: string
}) {
  const cover = await getCoverImage(item.slug)
  const client =
    item.client === item.title ? null : (item.clientShort ?? item.client)

  return (
    <article className="card card-lift group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-sunken">
        {cover ? (
          <Image
            src={cover.src}
            alt={`${item.client} — ${item.title}`}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <SystemPlate
            variant={item.plate}
            seed={item.slug}
            className="h-full rounded-none border-0"
          />
        )}
        {item.category ? (
          <p className="absolute bottom-3 left-3 rounded-md bg-brand px-2.5 py-1 text-2xs font-semibold uppercase tracking-[0.08em] text-brand-foreground">
            {item.category}
          </p>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground">
          <Link
            href={`/work/${item.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {item.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[0.9375rem] text-muted-foreground">
          {item.summary}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {client ? (
              <li className="flex items-center gap-2">
                <Building2
                  className="size-3.5 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                {client}
              </li>
            ) : null}
            {item.sector ? (
              <li className="flex items-center gap-2">
                <Tag
                  className="size-3.5 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                {item.sector}
              </li>
            ) : null}
          </ul>
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border text-foreground transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </article>
  )
}
