import Link from "next/link"
import { Container } from "@/components/section"
import { NodeField } from "@/components/node-field"
import { cn } from "@/lib/utils"

type Crumb = { name: string; href?: string }

/** The ink header every inner page opens with: trail, title, one line. */
export function PageBanner({
  crumbs,
  kicker,
  title,
  lede,
  children,
  overlap = false,
}: {
  crumbs: Crumb[]
  kicker?: string
  title: React.ReactNode
  lede?: React.ReactNode
  children?: React.ReactNode
  /** Leaves room at the foot for the next block to ride up over the banner. */
  overlap?: boolean
}) {
  return (
    <section className="on-ink relative isolate overflow-hidden bg-background">
      <NodeField className="-top-20 right-0 hidden size-[30rem] lg:block" />
      <Container>
        <div
          className={cn(
            "pt-12 sm:pt-16 lg:pt-20",
            overlap ? "pb-28 sm:pb-36 lg:pb-44" : "pb-12 sm:pb-16 lg:pb-20"
          )}
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.name} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-foreground"
                    >
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-brand-text">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {kicker ? (
            <p className="eyebrow mt-8 text-brand-text">{kicker}</p>
          ) : null}
          <h1
            className={cn(
              "display max-w-4xl text-4xl sm:text-5xl lg:text-6xl",
              kicker ? "mt-3" : "mt-6"
            )}
          >
            {title}
          </h1>
          {lede ? (
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{lede}</p>
          ) : null}
          <span aria-hidden="true" className="mt-7 block h-[3px] w-14 bg-brand" />
          {children}
        </div>
      </Container>
    </section>
  )
}
