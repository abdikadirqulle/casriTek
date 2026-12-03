import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"

import { Section, Container, SectionHeader, IconTile } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { services } from "@/content/services"
import { getCaseStudy } from "@/content/work"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design and development, custom software, web applications and systems, digital transformation, ICT consultancy, systems analysis and training.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services · Casritek",
    description:
      "Website design and development, custom software, web applications and systems, digital transformation, ICT consultancy, systems analysis and training.",
    url: "/services",
  },
}

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Services" }]}
        title="We start with the problem, not the platform."
        lede="Seven services. Each one exists because clients keep arriving with the same situation, so each is described that way: the problem, what we do about it, and what you end up with."
      />

      <Section tone="sunken" space="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Jump list — stays in view while the cards scroll past. */}
            <nav aria-label="Services" className="min-w-0 lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow text-muted-foreground">On this page</p>
                <ol className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
                  {services.map((s, i) => (
                    <li key={s.slug} className="shrink-0">
                      <Link
                        href={`#${s.slug}`}
                        className="group flex items-baseline gap-3 rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand lg:border-transparent lg:bg-transparent lg:hover:border-transparent lg:hover:bg-surface"
                      >
                        <span className="text-xs tabular-nums text-brand-text">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="whitespace-nowrap lg:whitespace-normal">
                          {s.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div className="min-w-0 space-y-6 lg:col-span-9">
              {services.map((service, i) => {
                const evidence = (service.evidence ?? [])
                  .map((slug) => getCaseStudy(slug))
                  .filter((c): c is NonNullable<typeof c> => Boolean(c))

                return (
                  <Reveal
                    as="article"
                    key={service.slug}
                    className="card overflow-hidden"
                  >
                    <div id={service.slug} className="p-6 sm:p-8 lg:p-10">
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <p className="eyebrow text-brand-text">
                            Service {String(i + 1).padStart(2, "0")}
                          </p>
                          <h2 className="display mt-3 text-2xl sm:text-3xl">
                            {service.title}
                          </h2>
                          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
                            {service.short}
                          </p>
                        </div>
                        <IconTile className="hidden size-14 sm:flex">
                          <Icon name={service.icon} className="size-6" />
                        </IconTile>
                      </div>

                      <div className="mt-8 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
                        <div>
                          <h3 className="text-sm font-semibold text-foreground">
                            The situation
                          </h3>
                          <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                            {service.problem}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-foreground">
                            What we do about it
                          </h3>
                          <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                            {service.approach}
                          </p>
                        </div>
                      </div>

                      <div className="mt-8">
                        <h3 className="text-sm font-semibold text-foreground">
                          What you get
                        </h3>
                        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-3 text-[0.9375rem] text-foreground"
                            >
                              <Check
                                className="mt-1 size-4 shrink-0 text-brand-text"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {evidence.length ? (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border bg-surface-sunken px-6 py-4 sm:px-8 lg:px-10">
                        <p className="text-sm font-semibold text-foreground">
                          Seen in
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {evidence.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/work/${c.slug}`}
                                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-foreground transition-colors hover:border-brand hover:text-brand-text"
                              >
                                {c.client === c.title
                                  ? c.title
                                  : (c.clientShort ?? c.client)}
                                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </Reveal>
                )
              })}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="How we work"
            title="The same six stages, whatever we build."
            lede="A five-page website and a full system follow the same path. One just takes longer than the other."
          />
          <ProcessTrack />
        </Container>
      </Section>

      <CTABand />
    </>
  )
}
