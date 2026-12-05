import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

export type PortfolioNode = {
  name: string
  summary: string
  href: string
  logo?: string
  external?: boolean
}

/**
 * Dark hub layout: CasriTek mark on the left, dotted branches to portfolio
 * nodes on the right — same idea as a product constellation, CasriTek colours.
 */
export function PortfolioConstellation({
  nodes,
  className,
}: {
  nodes: PortfolioNode[]
  className?: string
}) {
  return (
    <div className={cn("relative", className)}>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-6 xl:gap-10">
        {/* Hub mark */}
        <Reveal className="relative flex justify-center lg:justify-end lg:pr-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-8 -right-4 hidden w-px border-r border-dashed border-white/25 lg:block"
          />
          <div className="relative">
            <div className="absolute -inset-8 rounded-[2rem] bg-brand/25 blur-2xl" />
            <div className="relative size-44 rotate-[-8deg] overflow-hidden rounded-[1.75rem] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] sm:size-52 lg:size-56">
              <Image
                src="/casritek/casritek-logo.jpg"
                alt="CasriTek"
                fill
                sizes="(min-width: 1024px) 14rem, 11rem"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Reveal>

        {/* Branched list */}
        <ul className="relative space-y-5 sm:space-y-6">
          {/* Vertical dashed spine — desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-6 hidden h-[calc(100%-3rem)] w-px border-l border-dashed border-white/30 lg:block"
          />

          {nodes.map((node, i) => (
            <Reveal as="li" key={node.name} delay={i * 70} className="relative">
              {/* Horizontal branch from spine */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/2 hidden h-px w-8 -translate-y-1/2 border-t border-dashed border-white/30 lg:block"
              />
              <Link
                href={node.href}
                target={node.external ? "_blank" : undefined}
                rel={node.external ? "noopener noreferrer" : undefined}
                className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-brand/50 hover:bg-white/[0.07] sm:gap-5 sm:p-5 lg:ml-8"
              >
                <span className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm sm:size-16">
                  {node.logo ? (
                    <Image
                      src={node.logo}
                      alt=""
                      width={64}
                      height={64}
                      className="size-full object-cover"
                    />
                  ) : (
                    <span className="text-lg font-bold text-ink-900">
                      {node.name.slice(0, 1)}
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {node.name}
                    </span>
                    <ArrowUpRight
                      className="mt-1 size-4 shrink-0 text-white/40 transition-colors group-hover:text-brand"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-white/65">
                    {node.summary}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  )
}
