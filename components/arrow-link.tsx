import Link from "next/link"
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
  const content = (
    <>
      <span className="border-b border-current/25 pb-0.5 transition-colors group-hover:border-current">
        {children}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </>
  )

  const classes = cn(
    "group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-foreground hover:text-brand-text transition-colors",
    className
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
