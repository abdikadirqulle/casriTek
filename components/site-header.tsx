"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { company } from "@/content/company"
import { cn } from "@/lib/utils"

type NavItem = {
  name: string
  href: string
  children?: { name: string; href: string; tag?: string }[]
}

const nav: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    children: [
      { name: "All services", href: "/services" },
      { name: "Domain & Hosting", href: "/hosting", tag: "2027" },
    ],
  },
  { name: "Work", href: "/work" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)
  const isItemActive = (item: NavItem) =>
    isActive(item.href) || !!item.children?.some((c) => isActive(c.href))

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-surface transition-shadow duration-200",
        scrolled && !open && "shadow-[0_8px_24px_-16px_hsl(var(--ink-950)/0.3)]"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[80rem] items-stretch justify-between gap-6 px-5 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="CasriTek — home"
        >
          <Image
            src="/casritek/logo.png"
            alt=""
            width={32}
            height={32}
            className="size-8"
            priority
          />
          <span className="text-[1.3rem] font-semibold tracking-tight text-foreground">
            CasriTek
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex h-full items-stretch gap-8 lg:gap-10">
            {nav.map((item) => (
              <li key={item.href} className="group relative flex">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-1 text-[0.8125rem] font-medium uppercase tracking-[0.09em] transition-colors after:absolute after:inset-x-0 after:bottom-[-1px] after:h-[3px] after:origin-left after:bg-brand after:transition-transform after:duration-200",
                    isItemActive(item)
                      ? "text-foreground after:scale-x-100"
                      : "text-ink-600 after:scale-x-0 hover:text-foreground hover:after:scale-x-100"
                  )}
                >
                  {item.name}
                  {item.children ? (
                    <ChevronDown
                      className="size-3.5 transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
                {item.children ? (
                  <div className="invisible absolute left-1/2 top-full z-10 w-60 -translate-x-1/2 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="card p-2 shadow-[0_18px_36px_-18px_hsl(var(--ink-950)/0.3)]">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={pathname === child.href ? "page" : undefined}
                            className={cn(
                              "flex items-center justify-between rounded-md px-3 py-2.5 text-[0.9375rem] transition-colors hover:bg-foreground/[0.05]",
                              pathname === child.href ? "text-brand-text" : "text-foreground"
                            )}
                          >
                            {child.name}
                            {child.tag ? (
                              <span className="rounded-full bg-brand/[0.15] px-2 py-0.5 text-xs font-semibold text-brand-text">
                                {child.tag}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center md:flex">
          <Button asChild>
            <Link href="/contact">
              Start a Project
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 inline-flex size-11 items-center justify-center self-center rounded-md text-foreground md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <X className="size-6" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-surface md:hidden"
        >
          <nav aria-label="Primary" className="px-5 py-2 sm:px-6">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between border-b border-border py-5 text-2xl font-semibold tracking-tight",
                      isActive(item.href) ? "text-brand-text" : "text-foreground"
                    )}
                  >
                    {item.name}
                    <ArrowRight className="size-5 text-ink-400" aria-hidden="true" />
                  </Link>
                  {item.children
                    ?.filter((c) => c.href !== item.href)
                    .map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(child.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 border-b border-border py-4 pl-5 text-lg font-medium",
                          isActive(child.href) ? "text-brand-text" : "text-foreground"
                        )}
                      >
                        {child.name}
                        {child.tag ? (
                          <span className="rounded-full bg-brand/[0.15] px-2 py-0.5 text-xs font-semibold text-brand-text">
                            {child.tag}
                          </span>
                        ) : null}
                      </Link>
                    ))}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-6 w-full">
              <Link href="/contact" onClick={() => setOpen(false)}>
                Start a Project
              </Link>
            </Button>
            <div className="mt-8 space-y-1.5 text-[0.9375rem]">
              <p>
                <a href={`mailto:${company.email}`} className="text-foreground">
                  {company.email}
                </a>
              </p>
              <p>
                <a href={`tel:${company.phoneHref}`} className="text-foreground">
                  {company.phone}
                </a>
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
