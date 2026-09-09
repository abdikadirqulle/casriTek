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
import { getWorkAssets } from "@/lib/work-assets"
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

  const assets = await getWorkAssets(slug)
  const social = assets.cover ?? assets.hero
  // Products carry the same client and title; don't repeat it.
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
      images: social ? [{ url: social.src }] : undefined,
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
  const assets = await getWorkAssets(slug)
  const leadImage = assets.hero ?? assets.cover ?? assets.dashboard
  const gallery = [
    ...assets.screens,
    ...(assets.dashboard && assets.dashboard !== leadImage ? [assets.dashboard] : []),
    ...assets.mobiles,
  ]

  const servicesDelivered = (item.services ?? [])
    .map((s) => getService(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))

  const related = work.filter((w) => w.slug !== item.slug).slice(0, 2)
  const showNarrative = hasNarrative(item)

  const facts = [
    sameName ? null : { label: "Client", value: item.client },
    item.category ? { label: "Discipline", value: item.category } : null,
    item.sector ? { label: "Sector", value: item.sector } : null,
    item.year ? { label: "Year", value: item.year } : null,
  ].filter((f): f is { label: string; value: string } => Boolean(f))

  return (
    <>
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
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    Live
                  </dt>
                  <dd className="mt-2">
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

      {/* Lead visual — real screenshot when supplied, schematic plate otherwise. */}
      <Section tone="ink" space="sm" className="pt-0">
        <Container>
          <Reveal>
            {leadImage ? (
              <BrowserFrame
                src={leadImage.src}
                alt={`${item.client} — ${item.title}`}
                width={leadImage.width}
                height={leadImage.height}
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

      {showNarrative ? (
        <Section tone="paper" space="lg">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-8 lg:col-span-7">
                {item.description ? (
                  <Reveal>
                    <Block title="Overview">{item.description}</Block>
                  </Reveal>
                ) : null}
                {item.challenge ? (
                  <Reveal>
                    <Block title="Challenge">{item.challenge}</Block>
                  </Reveal>
                ) : null}
                {item.solution ? (
                  <Reveal>
                    <Block title="Solution">{item.solution}</Block>
                  </Reveal>
                ) : null}
                {item.outcome ? (
                  <Reveal>
                    <Block title="Outcome">{item.outcome}</Block>
                  </Reveal>
                ) : null}
              </div>

              <div className="lg:col-span-5 lg:pl-8">
                {item.capabilities?.length ? (
                  <Reveal>
                    <h2 className="eyebrow text-muted-foreground">
                      Key capabilities
                    </h2>
                    <ul className="mt-6 border-t border-border">
                      {item.capabilities.map((c) => (
                        <li
                          key={c}
                          className="flex items-baseline gap-4 border-b border-border py-4 text-[0.9375rem]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                          />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ) : null}

                {item.technology?.length ? (
                  <Reveal className="mt-12">
                    <h2 className="eyebrow text-muted-foreground">Built with</h2>
                    <ul className="mt-5 flex flex-wrap gap-2">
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
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {gallery.length ? (
        <Section tone="sunken" space="lg" rule>
          <Container>
            <h2 className="eyebrow text-muted-foreground">System showcase</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {gallery.map((shot) => (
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
      ) : item.screensWithheld ? (
        <Section tone="sunken" space="lg" rule>
          <Container size="narrow">
            <Reveal>
              <h2 className="eyebrow text-muted-foreground">System showcase</h2>
              <p className="mt-6 text-xl text-foreground">
                Screens from this system are not published on this site.
              </p>
              <p className="mt-4 text-muted-foreground">
                It holds records belonging to the institution that operates it.
                We can walk you through the system directly, or share a redacted
                demonstration environment, on request.
              </p>
              <div className="mt-8">
                <ArrowLink href="/contact">Request a walkthrough</ArrowLink>
              </div>
            </Reveal>
          </Container>
        </Section>
      ) : null}

      {servicesDelivered.length ? (
        <Section tone="paper" space="lg">
          <Container>
            <h2 className="eyebrow text-muted-foreground">Services drawn on</h2>
            <ul className="mt-6 border-t border-border">
              {servicesDelivered.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={Math.min(i, 4) * 50}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="group flex items-center justify-between gap-6 border-b border-border py-4 transition-colors hover:text-brand-text"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <Icon name={s.icon} className="size-4 text-brand-text" />
                      {s.title}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-brand-text"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {related.length ? (
        <Section tone="sunken" space="lg" rule>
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

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow text-muted-foreground">{title}</h2>
      <div className="mt-3 max-w-prose text-[1.0625rem] leading-relaxed text-foreground/90">
        {children}
      </div>
    </div>
  )
}
