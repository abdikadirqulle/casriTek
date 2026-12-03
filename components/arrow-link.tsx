import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

/** The text-plus-arrow link used for every secondary action on the site. */
export function ArrowLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string
  children: React.ReactNode
  className?: string
  external?: boolean
}) {
  const classes = cn(
    "group inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand-text transition-colors hover:text-foreground",
    className
  )
  const content = (
    <>
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
      />
    </>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  )
}
