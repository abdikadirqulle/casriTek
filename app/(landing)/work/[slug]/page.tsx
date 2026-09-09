import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Section, Container } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { BrowserFrame, Plate } from "@/components/browser-frame"
import { SystemPlate } from "@/components/system-plate"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { WorkCardStandard } from "@/components/blocks/work-card"
import { InternalSystemNote } from "@/components/blocks/internal-system-note"
import { getCoverImage, getSupportingImages } from "@/lib/work-assets"
import { getCaseStudy, hasNarrative, work } from "@/content/work"
import { getService } from "@/content/services"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return work.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getCaseStudy(slug)
  if (!item) return {}

  const cover = await getCoverImage(slug)
  const name =
    item.title === item.client || item.title.startsWith(item.client)
      ? item.title
      : `${item.client} — ${item.title}`

  return {
    title: name,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: {
      title: `${name} · Casritek`,
      description: item.summary,
      url: `/work/${item.slug}`,
      type: "article",
      images: cover ? [{ url: cover.src }] : undefined,
    },
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const item = getCaseStudy(slug)
  if (!item) notFound()

  const sameName = item.client === item.title
  // One image carries the page. Supporting images are optional and, when there
  // are none, no section is rendered — the cover is never repeated to pad a gallery.
  const cover = await getCoverImage(slug)
  const supporting = await getSupportingImages(slug)

  const servicesDelivered = (item.services ?? [])
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))

  const related = work.filter((w) => w.slug !== item.slug).slice(0, 2)

  const facts = [
    sameName ? null : { label: "Client", value: item.client },
    item.category ? { label: "Discipline", value: item.category } : null,
    item.sector ? { label: "Sector", value: item.sector } : null,
    item.year ? { label: "Year", value: item.year } : null,
  ].filter((f): f is { label: string; value: string } => Boolean(f))

  return (
    <>
      {/* Header */}
      <Section tone="ink" space="md">
        <Container>
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/work" className="transition-colors hover:text-foreground">
                    Work
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-foreground">{item.title}</li>
              </ol>
            </nav>

            <p className="eyebrow text-brand-text">
              {sameName ? (item.category ?? "Project") : item.client}
            </p>
            <h1 className="display mt-4 max-w-4xl text-[2.5rem] sm:text-5xl lg:text-6xl">
              {item.title}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              {item.summary}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-foreground">
                    {f.value}
                  </dd>
                </div>
              ))}
              {item.website ? (
                <div>
                  <dt className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                    Live
                  </dt>
                  <dd className="mt-1.5">
                    <ArrowLink href={item.website} external>
                      Visit site
                    </ArrowLink>
                  </dd>
                </div>
              ) : null}
            </dl>
          </Reveal>
        </Container>
      </Section>

      {/* The one image, given real presence. */}
      <Section tone="ink" space="sm" className="pt-0">
        <Container>
          <Reveal>
            {cover ? (
              <BrowserFrame
                src={cover.src}
                alt={`${item.client} — ${item.title}`}
                width={cover.width}
                height={cover.height}
                priority
                sizes="(min-width: 1280px) 76rem, 100vw"
              />
            ) : (
              <SystemPlate
                variant={item.plate}
                seed={item.slug}
                label={item.category}
                title={item.title}
                className="aspect-[16/9] sm:aspect-[16/7]"
              />
            )}
          </Reveal>
        </Container>
      </Section>

      {/* Overview + capabilities, carrying the page in place of a gallery. */}
      {hasNarrative(item) || item.internalSystem ? (
        <Section tone="paper" space="lg">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                {item.description ? (
                  <Reveal>
                    <h2 className="eyebrow text-muted-foreground">Overview</h2>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-foreground/90">
                      {item.description}
                    </p>
                  </Reveal>
                ) : null}

                {item.challenge ? (
                  <Reveal className="mt-8">
                    <h2 className="eyebrow text-muted-foreground">Challenge</h2>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-foreground/90">
                      {item.challenge}
                    </p>
                  </Reveal>
                ) : null}

                {item.solution ? (
                  <Reveal className="mt-8">
                    <h2 className="eyebrow text-muted-foreground">Solution</h2>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-foreground/90">
                      {item.solution}
                    </p>
                  </Reveal>
                ) : null}

                {item.outcome ? (
                  <Reveal className="mt-8">
                    <h2 className="eyebrow text-muted-foreground">Outcome</h2>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-foreground/90">
                      {item.outcome}
                    </p>
                  </Reveal>
                ) : null}

                {item.internalSystem ? (
                  <Reveal className="mt-8">
                    <InternalSystemNote />
                  </Reveal>
                ) : null}
              </div>

              <div className="lg:col-span-7 lg:pl-4">
                {item.capabilities?.length ? (
                  <Reveal>
                    <h2 className="eyebrow text-muted-foreground">
                      Key capabilities
                    </h2>
                    <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                      {item.capabilities.map((c) => (
                        <li
                          key={c}
                          className="flex items-center gap-3 bg-background px-4 py-3.5 text-[0.9375rem] text-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-brand"
                          />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ) : null}

                {item.technology?.length ? (
                  <Reveal className="mt-8">
                    <h2 className="eyebrow text-muted-foreground">Built with</h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.technology.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ) : null}

                {servicesDelivered.length ? (
                  <Reveal className="mt-8">
                    <h2 className="eyebrow text-muted-foreground">
                      Services drawn on
                    </h2>
                    <ul className="mt-4 border-t border-border">
                      {servicesDelivered.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services#${s.slug}`}
                            className="group flex items-center justify-between gap-6 border-b border-border py-3 transition-colors hover:text-brand-text"
                          >
                            <span className="flex items-center gap-3 text-[0.9375rem] font-medium">
                              <Icon
                                name={s.icon}
                                className="size-4 text-brand-text"
                              />
                              {s.title}
                            </span>
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 16 16"
                              className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-brand-text"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 8h10M9 4l4 4-4 4" />
                            </svg>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Only rendered when genuinely additional images exist. */}
      {supporting.length ? (
        <Section tone="sunken" space="lg" rule>
          <Container>
            <h2 className="eyebrow text-muted-foreground">More from the system</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {supporting.map((shot) => (
                <Reveal key={shot.src}>
                  <Plate
                    src={shot.src}
                    alt={`${item.client} — ${item.title} interface`}
                    width={shot.width}
                    height={shot.height}
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {related.length ? (
        <Section tone="sunken" space="lg" rule={!supporting.length}>
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 className="eyebrow text-muted-foreground">More work</h2>
              <ArrowLink href="/work">All work</ArrowLink>
            </div>
            <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
              {related.map((r, i) => (
                <Reveal as="li" key={r.slug} delay={i * 70}>
                  <WorkCardStandard item={r} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <CTABand
        title="Starting something similar?"
        lede="If you are planning a system like this one, we can tell you what it realistically takes — scope, sequence and the decisions that matter early."
      />
    </>
  )
}
