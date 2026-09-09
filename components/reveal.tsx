"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

/**
 * Scroll reveal. Content is always in the DOM and always visible without JS —
 * the hidden state is applied by the `.js` class that RootLayout sets, so a
 * failed hydration can never leave the page blank.
 */
export function Reveal({
  delay = 0,
  as: Tag = "div",
  className,
  children,
}: {
  delay?: number
  as?: "div" | "li" | "article" | "section" | "span"
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.setAttribute("data-reveal", "shown")
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Reveal when the element enters view, and also when it is already
          // at or above the fold — a fast scroll can carry an element past the
          // viewport without any frame reporting it as intersecting, which
          // would otherwise leave it hidden for good.
          const alreadyPassed = entry.boundingClientRect.top < window.innerHeight
          if (entry.isIntersecting || alreadyPassed) {
            entry.target.setAttribute("data-reveal", "shown")
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
      className={cn(className)}
    >
      {children}
    </Tag>
  )
}
