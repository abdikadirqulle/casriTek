import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArrowUpRight, Check } from "lucide-react"
import { Section, Container, Eyebrow, SectionHeader } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { BrowserFrame, Plate } from "@/components/browser-frame"
import { SystemPlate } from "@/components/system-plate"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProjectCard } from "@/components/blocks/work-card"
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
      title: `${name} · CasriTek`,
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

  // Same kind of work first, then whatever else is strongest.
  const related = [
    ...work.filter((w) => w.slug !== item.slug && w.group === item.group),
    ...work.filter((w) => w.slug !== item.slug && w.group !== item.group),
  ].slice(0, 3)

  // Projects with no written material show the fact sheet on its own, centred.
  const hasBody = hasNarrative(item) || Boolean(item.internalSystem)

  const narrative = [
    item.challenge ? { label: "The challenge", body: item.challenge } : null,
    item.solution ? { label: "What we built", body: item.solution } : null,
    item.outcome ? { label: "The outcome", body: item.outcome } : null,
  ].filter((n): n is { label: string; body: string } => Boolean(n))

  const facts = [
    sameName ? null : { label: "Client", value: item.client },
    item.category ? { label: "Discipline", value: item.category } : null,
    item.sector ? { label: "Sector", value: item.sector } : null,
    item.year ? { label: "Year", value: item.year } : null,
  ].filter((f): f is { label: string; value: string } => Boolean(f))

  return (
    <>
      <PageBanner
        crumbs={[{ name: "Work", href: "/work" }, { name: item.title }]}
        kicker={sameName ? (item.category ?? "Project") : item.client}
        title={item.title}
        lede={item.summary}
        overlap
      />

      {/* Cover — smaller than full bleed so the page stays balanced. */}
      <div className="relative z-10 -mt-10 sm:-mt-14 lg:-mt-16">
        <Container>
          <Reveal className="mx-auto max-w-3xl lg:max-w-4xl">
            {cover ? (
              <BrowserFrame
                src={cover.src}
                alt={`${item.client} — ${item.title}`}
                width={cover.width}
                height={cover.height}
                priority
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="shadow-frame"
              />
            ) : (
              <SystemPlate
                variant={item.plate}
                seed={item.slug}
                label={item.category}
                title={item.title}
                className="aspect-[16/10]"
              />
            )}
          </Reveal>
        </Container>
      </div>

      <Section tone="paper" space="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className={hasBody ? "lg:col-span-7" : "hidden"}>
              {item.description ? (
                <Reveal>
                  <Eyebrow>Overview</Eyebrow>
                  <p className="mt-4 text-xl leading-relaxed text-foreground">
                    {item.description}
                  </p>
                </Reveal>
              ) : null}

              {narrative.map((n) => (
                <Reveal key={n.label} className="mt-10">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    {n.label}
                  </h2>
                  <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted-foreground">
                    {n.body}
                  </p>
                </Reveal>
              ))}

              {item.capabilities?.length ? (
                <Reveal className={item.description ? "mt-10" : undefined}>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    What it covers
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {item.capabilities.map((c) => (
                      <li
                        key={c}
                        className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3.5 text-[0.9375rem] font-medium text-foreground"
                      >
                        <Check
                          className="size-4 shrink-0 text-brand-text"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        {c}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              {item.internalSystem ? (
                <Reveal className="mt-10">
                  <InternalSystemNote />
                </Reveal>
              ) : null}
            </div>

            {/* Fact sheet */}
            <aside
              className={hasBody ? "lg:col-span-5" : "lg:col-span-6 lg:col-start-4"}
            >
              <Reveal delay={80} className="card overflow-hidden lg:sticky lg:top-28">
                <h2 className="on-ink bg-background px-6 py-4 text-sm font-semibold uppercase tracking-[0.09em]">
                  Project details
                </h2>
                <dl className="divide-y divide-border px-6">
                  {facts.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-baseline justify-between gap-6 py-4"
                    >
                      <dt className="shrink-0 text-sm text-muted-foreground">
                        {f.label}
                      </dt>
                      <dd className="text-right text-[0.9375rem] font-medium text-foreground">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                  {item.technology?.length ? (
                    <div className="py-4">
                      <dt className="text-sm text-muted-foreground">Built with</dt>
                      <dd className="mt-3 flex flex-wrap gap-2">
                        {item.technology.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border px-2.5 py-1 text-sm text-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                  {servicesDelivered.length ? (
                    <div className="py-4">
                      <dt className="text-sm text-muted-foreground">
                        Services involved
                      </dt>
                      <dd className="mt-3">
                        <ul className="space-y-2.5">
                          {servicesDelivered.map((s) => (
                            <li key={s.slug}>
                              <Link
                                href={`/services/${s.slug}`}
                                className="group flex items-center gap-3 text-[0.9375rem] font-medium text-foreground transition-colors hover:text-brand-text"
                              >
                                <Icon
                                  name={s.icon}
                                  className="size-4 shrink-0 text-brand-text"
                                />
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ) : null}
                </dl>
                {item.website ? (
                  <div className="border-t border-border p-6">
                    <Button asChild className="w-full">
                      <a href={item.website} target="_blank" rel="noopener noreferrer">
                        Visit the live site
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                ) : null}
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Gallery: drop 1.png … 6.png into public/work/<slug>/ to fill this. */}
      {supporting.length ? (
        <Section tone="sunken" space="lg">
          <Container>
            <Reveal>
              <Eyebrow>Gallery</Eyebrow>
              <h2 className="display mt-3 text-2xl sm:text-3xl">
                More from the project
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Additional screens and details from {item.title}.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {supporting.map((shot, i) => (
                <Reveal as="li" key={shot.src} delay={(i % 2) * 70}>
                  <Plate
                    src={shot.src}
                    alt={`${item.client} — ${item.title} · image ${shot.slot ?? i + 1}`}
                    caption={`Image ${shot.slot ?? i + 1}`}
                    width={shot.width}
                    height={shot.height}
                  />
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {related.length ? (
        <Section tone="sunken" space="lg" rule={supporting.length > 0}>
          <Container>
            <SectionHeader
              eyebrow="More work"
              title="Other projects."
              actions={<ArrowLink href="/work">View all projects</ArrowLink>}
            />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <Reveal as="li" key={r.slug} delay={i * 70}>
                  <ProjectCard item={r} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <CTABand
        tone={related.length ? "sunken" : "paper"}
        title="Starting something similar?"
        lede="If you want something along these lines, we can tell you what it would take: scope, timing and the decisions worth making early."
      />
    </>
  )
}
