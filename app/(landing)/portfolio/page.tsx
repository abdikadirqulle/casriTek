import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Section, Container, Eyebrow } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { CTABand } from "@/components/blocks/cta-band"
import { ProjectCard } from "@/components/blocks/work-card"
import { products } from "@/content/products"
import {
  featuredWork,
  workByGroup,
  type CaseStudy,
} from "@/content/work"
import { getCoverImage } from "@/lib/work-assets"

export const metadata: Metadata = {
  title: "Our Portfolio",
  description:
    "Websites, products, institutional systems and publication design from CasriTek — work you can open and look at.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Our Portfolio · CasriTek",
    description:
      "Websites, products, institutional systems and publication design from CasriTek.",
    url: "/portfolio",
  },
}

/** Showcase spine: products first, then a short list of digital projects. */
const showcaseSlugs = [
  "mojca-website",
  "harrdo",
  "maragcloud",
  "trackly",
  "apams",
  "noya-spa",
]

export default async function PortfolioPage() {
  const showcase = showcaseSlugs
    .map((slug) => featuredWork.find((w) => w.slug === slug))
    .filter((w): w is CaseStudy => Boolean(w))

  const showcaseRows = await Promise.all(
    showcase.map(async (item) => ({
      item,
      cover: await getCoverImage(item.slug),
    }))
  )

  const publications = workByGroup("publications")

  return (
    <>
      <PageBanner
        crumbs={[{ name: "Our Portfolio" }]}
        kicker="Portfolio"
        title="Work shaped for the organisations that use it."
        lede="Products we run, websites and systems we built for clients, and the publications we design for institutions — gathered in one place."
      />

      {/* Own products — logo-led strip, not a dotted tree */}
      <Section tone="ink" space="lg" id="products">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Our products</Eyebrow>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              Platforms we design, build and ship.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              CasriTek products sit alongside client work — finance for small
              businesses, and notary operations for professional offices.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-6 lg:grid-cols-2">
            {products.map((product, i) => (
              <Reveal as="li" key={product.name} delay={i * 90}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-sunken p-6 sm:p-8">
                  <div className="flex items-start gap-5">
                    <span className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-background ring-1 ring-border">
                      <Image
                        src={product.logo}
                        alt=""
                        width={64}
                        height={64}
                        className="size-12 object-contain"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium uppercase tracking-[0.08em] text-brand-text">
                        {product.kind}
                      </p>
                      <h3 className="mt-2 display text-2xl sm:text-3xl">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-5 flex-1 text-[0.9375rem] text-muted-foreground">
                    {product.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {product.features.slice(0, 4).map((f) => (
                      <li
                        key={f.name}
                        className="rounded-md border border-border bg-background px-2.5 py-1 text-2xs font-semibold uppercase tracking-[0.06em] text-muted-foreground"
                      >
                        {f.name}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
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
                    ) : null}
                    {product.workSlug ? (
                      <Button
                        asChild
                        size="sm"
                        variant={product.url ? "outline" : "default"}
                      >
                        <Link href={`/work/${product.workSlug}`}>
                          Case study
                          <ArrowRight aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Selected digital work — alternating rows */}
      <Section tone="paper" space="lg" id="selected">
        <Container>
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <Eyebrow>01 / Selected work</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl">
                Sites and systems in the field.
              </h2>
            </div>
            <p className="max-w-sm text-muted-foreground lg:text-right">
              A short cut of recent client work. The full catalogue lives on the
              Work page.
            </p>
          </Reveal>

          <ol className="mt-14 space-y-16 lg:space-y-20">
            {showcaseRows.map(({ item, cover }, index) => {
              const odd = index % 2 === 1
              return (
                <Reveal as="li" key={item.slug} delay={(index % 3) * 60}>
                  <article
                    className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-12 ${
                      odd ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div className="lg:col-span-7">
                      <Link
                        href={`/work/${item.slug}`}
                        className="group relative block aspect-[16/10] overflow-hidden rounded-2xl bg-surface-sunken ring-1 ring-border"
                      >
                        {cover ? (
                          <Image
                            src={cover.src}
                            alt={`${item.client} — ${item.title}`}
                            fill
                            sizes="(min-width: 1024px) 42rem, 100vw"
                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            priority={index < 2}
                          />
                        ) : null}
                        <span className="absolute left-4 top-4 rounded-md bg-brand px-2.5 py-1 text-2xs font-semibold uppercase tracking-[0.08em] text-brand-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </div>
                    <div className="lg:col-span-5">
                      {item.category ? (
                        <p className="eyebrow text-brand-text">{item.category}</p>
                      ) : null}
                      <h3 className="display mt-3 text-2xl sm:text-3xl">
                        <Link
                          href={`/work/${item.slug}`}
                          className="transition-colors hover:text-brand-text"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm font-medium text-muted-foreground">
                        {item.clientShort ?? item.client}
                      </p>
                      <p className="mt-4 text-[0.9375rem] text-muted-foreground">
                        {item.summary}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/work/${item.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand-text"
                        >
                          View project
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                        {item.website ? (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                          >
                            Live site
                            <ArrowUpRight
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </ol>

          <Reveal className="mt-14 flex justify-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/work">
                Browse all projects
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Publications — large covers, room to grow */}
      <Section tone="sunken" space="lg" id="publications">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>02 / Publications</Eyebrow>
            <h2 className="display mt-4 text-3xl sm:text-4xl">
              Reports and publication design.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Covers and layouts for institutional performance reports — with
              space for the next brief you send us.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {publications.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={i * 80}>
                <ProjectCard
                  item={item}
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <CTABand
        tone="paper"
        title="Let's discuss your project."
        lede="A new website, a system, a report, or something you are still scoping. A short note is enough to start."
      />
    </>
  )
}
