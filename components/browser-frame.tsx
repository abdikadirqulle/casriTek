import Image from "next/image"
import { cn } from "@/lib/utils"

/**
 * Presents a product screenshot inside restrained browser chrome so the software
 * reads as a real system rather than a floating rectangle.
 */
export function BrowserFrame({
  src,
  alt,
  url,
  priority = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  className,
  width = 1600,
  height = 910,
  uniform = false,
}: {
  src: string
  alt: string
  url?: string
  priority?: boolean
  sizes?: string
  className?: string
  width?: number
  height?: number
  /** Fixed viewport; full image visible via object-contain. */
  uniform?: boolean
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-lg border border-border-strong bg-surface shadow-frame",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface-sunken px-3 py-2.5 sm:px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-ink-300" />
          <span className="size-2.5 rounded-full bg-ink-300" />
          <span className="size-2.5 rounded-full bg-ink-300" />
        </div>
        {url ? (
          <div className="min-w-0 flex-1">
            <div className="mx-auto max-w-xs truncate rounded border border-border bg-background px-3 py-1 text-center text-2xs text-muted-foreground">
              {url}
            </div>
          </div>
        ) : null}
        <div className="w-[42px] shrink-0" aria-hidden="true" />
      </div>
      {uniform ? (
        <div className="relative aspect-[16/10] bg-surface-sunken">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-contain p-2 sm:p-3"
          />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="block h-auto w-full"
        />
      )}
    </figure>
  )
}

/**
 * A plain framed screenshot without browser chrome — for application interiors
 * and mobile captures.
 *
 * Pass `uniform` for gallery grids: every cell shares the same frame size and
 * the full image stays visible (object-contain), even when aspect ratios differ.
 */
export function Plate({
  src,
  alt,
  caption,
  width = 1600,
  height = 1000,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className,
  uniform = false,
}: {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  sizes?: string
  className?: string
  uniform?: boolean
}) {
  return (
    <figure className={cn("space-y-3", className)}>
      <div
        className={cn(
          "overflow-hidden rounded-lg border border-border shadow-frame",
          uniform
            ? "relative aspect-[4/3] bg-surface-sunken"
            : "bg-surface"
        )}
      >
        {uniform ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-contain p-2 sm:p-3"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            className="block h-auto w-full"
          />
        )}
      </div>
      {caption ? (
        <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>
      ) : null}
    </figure>
  )
}
