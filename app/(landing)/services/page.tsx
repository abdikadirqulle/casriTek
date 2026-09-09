import type { Metadata } from "next"
import Link from "next/link"

import { Section, Container } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { services } from "@/content/services"
import { getCaseStudy } from "@/content/work"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, management information systems, digital transformation, ICT consultancy, systems analysis, website development, and training — for institutions and organisations.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services · Casritek",
    description:
      "Custom software, management information systems, digital transformation, ICT consultancy, systems analysis, website development, and training.",
    url: "/services",
  },
}

export default function ServicesPage() {
  return (
    <>
      <Section tone="paper" space="lg" className="border-b border-border">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-brand">Services</p>
                <h1 className="display mt-6 text-[2.75rem] sm:text-6xl lg:text-7xl">
                  We start with the problem, not the platform.
                </h1>
                <p className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl">
                  Every capability below exists because a client arrived with a
                  process that had outgrown the way it was recorded. What follows
                  is what that situation usually looks like, and what we do about it.
                </p>
              </Reveal>
            </div>

            <nav aria-label="Services" className="lg:col-span-5 lg:pl-8">
              <Reveal delay={80}>
                <h2 className="eyebrow text-muted-foreground">On this page</h2>
                <ul className="mt-6 border-t border-border">
                  {services.map((s) => (
                    <li key={s.slug} className="border-b border-border">
                      <Link
                        href={`#${s.slug}`}
                        className="block py-3.5 text-[0.9375rem] text-muted-foreground transition-colors hover:text-brand"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </nav>
          </div>
        </Container>
      </Section>

      {services.map((service, i) => {
        const evidence = (service.evidence ?? [])
          .map((slug) => getCaseStudy(slug))
          .filter((c): c is NonNullable<typeof c> => Boolean(c))

        return (
          <Section
            key={service.slug}
            id={service.slug}
            tone={i % 2 === 0 ? "paper" : "sunken"}
            space="lg"
            rule={i > 0}
            className="scroll-mt-20"
          >
            <Container>
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <Reveal>
                    <span
                      className="text-sm tabular-nums text-brand"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-5xl">
                      {service.title}
                    </h2>
                  </Reveal>
                </div>

                <div className="lg:col-span-7">
                  <Reveal delay={60}>
                    <div className="space-y-8">
                      <div>
                        <h3 className="eyebrow text-muted-foreground">
                          The problem
                        </h3>
                        <p className="mt-3 max-w-prose text-lg text-foreground/90">
                          {service.problem}
                        </p>
                      </div>
                      <div>
                        <h3 className="eyebrow text-muted-foreground">
                          How we approach it
                        </h3>
                        <p className="mt-3 max-w-prose text-lg text-foreground/90">
                          {service.approach}
                        </p>
                      </div>
                      <div>
                        <h3 className="eyebrow text-muted-foreground">
                          What you get
                        </h3>
                        <ul className="mt-4 border-t border-border">
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-baseline gap-4 border-b border-border py-3.5 text-[0.9375rem]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                              />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {evidence.length ? (
                        <div className="pt-2">
                          <h3 className="eyebrow text-muted-foreground">
                            Where we&apos;ve done this
                          </h3>
                          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                            {evidence.map((c) => (
                              <li key={c.slug}>
                                <ArrowLink href={`/work/${c.slug}`}>
                                  {c.client} — {c.title}
                                </ArrowLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </Reveal>
                </div>
              </div>
            </Container>
          </Section>
        )
      })}

      <Section tone="ink" space="xl">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">How we work</p>
            <h2 className="display mt-6 text-4xl sm:text-5xl lg:text-6xl">
              The same six stages, whatever the engagement.
            </h2>
          </div>
          <ProcessTrack />
        </Container>
      </Section>

      <CTABand />
    </>
  )
}
