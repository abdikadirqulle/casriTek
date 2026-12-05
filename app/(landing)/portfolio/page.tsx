import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Section, Container, Eyebrow, IconTile } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import {
  PortfolioConstellation,
  type PortfolioNode,
} from "@/components/blocks/portfolio-constellation"
import { products } from "@/content/products"
import { NodeField } from "@/components/node-field"

export const metadata: Metadata = {
  title: "Our Portfolio",
  description:
    "CasriTek’s own products — E-Xisaabi, MaragCloud and Trackly — built for finance, notary operations and personal performance.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Our Portfolio · CasriTek",
    description: "CasriTek products: E-Xisaabi, MaragCloud and Trackly.",
    url: "/portfolio",
  },
}

function buildNodes(): PortfolioNode[] {
  return products.map((product) => ({
    name: product.name,
    summary: product.summary,
    logo: product.logo,
    href:
      product.url ??
      (product.workSlug ? `/work/${product.workSlug}` : "/contact"),
    external: Boolean(product.url),
  }))
}

export default function PortfolioPage() {
  const nodes = buildNodes()

  return (
    <>
      <section className="relative isolate overflow-hidden bg-surface">
        <Container>
          <div className="max-w-3xl py-14 sm:py-16 lg:py-20">
            <Reveal>
              <p className="eyebrow text-brand-text">Portfolio</p>
              <h1 className="display mt-4 text-4xl text-foreground sm:text-5xl lg:text-6xl">
                Our Portfolio
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
                CasriTek’s own products — finance software, a notary management
                system, and a personal performance mobile app.
              </p>
              <span
                aria-hidden="true"
                className="mt-7 block h-[3px] w-14 bg-brand"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="on-ink relative isolate overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
        <NodeField className="-left-32 -top-24 hidden size-[28rem] opacity-40 lg:block" />
        <NodeField className="-bottom-40 -right-24 hidden size-[32rem] opacity-30 lg:block" />
        <Container>
          <PortfolioConstellation nodes={nodes} />
        </Container>
      </section>

      {/* What each product covers */}
      <Section tone="paper" space="lg" id="products">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Inside the products</Eyebrow>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              What each one is built to do.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three products, three jobs — day-to-day money, notary office
              operations, and personal performance on mobile.
            </p>
          </Reveal>

          <ul className="mt-12 space-y-8">
            {products.map((product, i) => (
              <Reveal as="li" key={product.name} delay={i * 70}>
                <article className="grid items-start gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                  <div className="flex items-start gap-4 lg:col-span-5">
                    <span className="relative flex size-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-border">
                      <Image
                        src={product.logo}
                        alt=""
                        width={64}
                        height={64}
                        className="size-full object-cover"
                      />
                    </span>
                    <div>
                      <p className="text-sm font-medium uppercase tracking-[0.08em] text-brand-text">
                        {product.kind}
                      </p>
                      <h3 className="display mt-2 text-2xl sm:text-3xl">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-[0.9375rem] text-muted-foreground">
                        {product.summary}
                      </p>
                      <div className="mt-5">
                        {product.url ? (
                          <Button asChild size="sm">
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Visit {product.urlLabel ?? product.name}
                              <ArrowUpRight aria-hidden="true" />
                            </a>
                          </Button>
                        ) : product.workSlug ? (
                          <Button asChild size="sm" variant="outline">
                            <Link href={`/work/${product.workSlug}`}>
                              View case study
                              <ArrowRight aria-hidden="true" />
                            </Link>
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="eyebrow text-muted-foreground">Covers</p>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {product.features.map((f) => (
                        <li
                          key={f.name}
                          className="flex items-center gap-3 rounded-xl border border-border bg-surface-sunken px-4 py-3"
                        >
                          <IconTile>
                            <Icon name={f.icon} />
                          </IconTile>
                          <span className="text-sm font-semibold text-foreground">
                            {f.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Bridge to client work */}
      <Section tone="sunken" space="lg" id="client-work">
        <Container>
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <Eyebrow>Client work</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl">
                Alongside our products, we build for clients.
              </h2>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Websites, institutional systems and publication design for
                businesses, NGOs and government — collected on the Work page.
              </p>
            </Reveal>
            <Reveal delay={80} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Button asChild size="lg">
                <Link href="/work">
                  Browse client work
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Our services</Link>
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <CTABand
        tone="paper"
        title="Building a product of your own?"
        lede="We design and ship software for specialised industries and everyday work. Tell us what you need."
      />
    </>
  )
}
