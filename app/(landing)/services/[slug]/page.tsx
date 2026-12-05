import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"

import { Section, Container, Eyebrow, IconTile } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProjectCard } from "@/components/blocks/work-card"
import { ProcessTrack } from "@/components/blocks/process-track"
import { getService, services } from "@/content/services"
import { getCaseStudy } from "@/content/work"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} · CasriTek`,
      description: service.short,
      url: `/services/${service.slug}`,
    },
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const index = services.findIndex((s) => s.slug === service.slug)
  const evidence = (service.evidence ?? [])
    .map((s) => getCaseStudy(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))

  const others = services.filter((s) => s.slug !== service.slug)

  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Services", href: "/services" },
          { name: service.title },
        ]}
        kicker={`Service ${String(index + 1).padStart(2, "0")} of ${String(services.length).padStart(2, "0")}`}
        title={service.title}
        lede={service.description}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/contact">
              Start a project
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/services">All services</Link>
          </Button>
        </div>
      </PageBanner>

      {/* Overview + includes */}
      <Section tone="paper" space="lg">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="flex items-start gap-5">
                <IconTile className="size-14">
                  <Icon name={service.icon} className="size-6" />
                </IconTile>
                <div>
                  <Eyebrow>Overview</Eyebrow>
                  <h2 className="display mt-3 text-2xl sm:text-3xl">
                    What this service covers.
                  </h2>
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
                {service.overview}
              </p>
              <p className="mt-5 max-w-2xl text-muted-foreground">
                {service.approach}
              </p>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-5">
              <div className="card h-full p-6 sm:p-8">
                <h3 className="text-sm font-semibold text-foreground">
                  Services include
                </h3>
                <ul className="mt-5 space-y-3">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.9375rem] text-foreground"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-brand-text"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Who for + outcomes */}
      <Section tone="sunken" space="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <Reveal>
              <Eyebrow>Who it is for</Eyebrow>
              <h2 className="display mt-3 text-2xl sm:text-3xl">
                Organisations that need this.
              </h2>
              <ul className="mt-8 space-y-4">
                {service.whoFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 border-b border-border pb-4 text-[0.9375rem] text-foreground last:border-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-brand"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={80}>
              <Eyebrow>What you get</Eyebrow>
              <h2 className="display mt-3 text-2xl sm:text-3xl">
                Outcomes we aim for.
              </h2>
              <ul className="mt-8 grid gap-4 sm:grid-cols-1">
                {service.outcomes.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-4 rounded-xl border border-border bg-surface p-5"
                  >
                    <span className="numeral text-2xl text-brand-text">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[0.9375rem] font-medium leading-snug text-foreground">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section tone="paper" space="lg">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="display mt-3 text-2xl sm:text-3xl">
              The same five stages, adapted to this service.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Discovery through delivery — whether the output is a website, an
              app, a system, a report or advice.
            </p>
          </Reveal>
          <ProcessTrack />
        </Container>
      </Section>

      {/* Evidence */}
      {evidence.length ? (
        <Section tone="sunken" space="lg">
          <Container>
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Related work</Eyebrow>
                <h2 className="display mt-3 text-2xl sm:text-3xl">
                  Seen in our portfolio.
                </h2>
              </div>
              <ArrowLink href="/work">View all projects</ArrowLink>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {evidence.map((item, i) => (
                <Reveal as="li" key={item.slug} delay={(i % 3) * 70}>
                  <ProjectCard item={item} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Other services */}
      <Section tone="paper" space="lg">
        <Container>
          <Reveal>
            <Eyebrow>More services</Eyebrow>
            <h2 className="display mt-3 text-2xl sm:text-3xl">
              Explore the rest of what we do.
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 50}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-brand"
                >
                  <div className="flex items-start justify-between gap-3">
                    <IconTile>
                      <Icon name={s.icon} />
                    </IconTile>
                    <ArrowUpRight
                      className="size-4 text-muted-foreground transition-colors group-hover:text-brand-text"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold leading-snug text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <CTABand
        title="Ready to talk about this service?"
        lede="Tell us what you need. A short note is enough — we will reply with how we would approach it."
      />
    </>
  )
}
