import type { Metadata } from "next"
import Link from "next/link"

import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { services } from "@/content/services"
import { getCaseStudy } from "@/content/work"
import { cn } from "@/lib/utils"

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
      {/* Hero + jump grid */}
      <Section tone="paper" space="lg" className="border-b border-border">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Services</Eyebrow>
            <h1 className="display mt-4 text-[2.5rem] sm:text-5xl lg:text-6xl">
              We start with the problem, not the platform.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Seven capabilities, each one shaped by a situation clients keep
              arriving with.
            </p>
          </Reveal>

          <nav aria-label="Services" className="mt-10">
            <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.slug}
                  delay={Math.min(i, 6) * 40}
                  className="bg-background"
                >
                  <Link
                    href={`#${s.slug}`}
                    className="group flex h-full items-start gap-3 p-4 transition-colors hover:bg-foreground/[0.03]"
                  >
                    <Icon
                      name={s.icon}
                      className="mt-0.5 size-4 shrink-0 text-brand-text"
                    />
                    <span className="text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-brand-text">
                      {s.title}
                    </span>
                  </Link>
                </Reveal>
              ))}

              {/* Closes the 8-cell grid rather than leaving a dead square. */}
              <Reveal as="li" delay={280} className="bg-surface-sunken">
                <Link
                  href="/contact"
                  className="group flex h-full items-center justify-between gap-3 p-4 transition-colors hover:bg-foreground/[0.04]"
                >
                  <span className="text-sm font-medium text-foreground transition-colors group-hover:text-brand-text">
                    Not sure? Ask us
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
              </Reveal>
            </ul>
          </nav>
        </Container>
      </Section>

      {/* Service rows — alternating sides, no repeated cards. */}
      {services.map((service, i) => {
        const evidence = (service.evidence ?? [])
          .map((slug) => getCaseStudy(slug))
          .filter((c): c is NonNullable<typeof c> => Boolean(c))
        const reversed = i % 2 === 1

        return (
          <Section
            key={service.slug}
            id={service.slug}
            tone={reversed ? "sunken" : "paper"}
            space="md"
            rule
            className="scroll-mt-20"
          >
            <Container>
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Identity column */}
                <div className={cn("lg:col-span-4", reversed && "lg:order-2")}>
                  <Reveal>
                    <div className="flex items-center gap-3">
                      <Icon name={service.icon} className="size-5 text-brand-text" />
                      <span className="text-2xs tabular-nums text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="mt-3 text-2xl font-medium leading-snug text-foreground sm:text-[1.75rem]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-muted-foreground">{service.short}</p>

                    {evidence.length ? (
                      <div className="mt-6 border-t border-border pt-4">
                        <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                          Evidence
                        </p>
                        <ul className="mt-3 space-y-2">
                          {evidence.map((c) => (
                            <li key={c.slug}>
                              <ArrowLink href={`/work/${c.slug}`} className="text-sm">
                                {c.title}
                              </ArrowLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </Reveal>
                </div>

                {/* Detail column */}
                <div className={cn("lg:col-span-8", reversed && "lg:order-1")}>
                  <Reveal delay={60}>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="rounded-lg border border-border bg-surface p-5">
                        <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                          The problem
                        </p>
                        <p className="mt-2.5 text-[0.9375rem] text-foreground/90">
                          {service.problem}
                        </p>
                      </div>
                      <div className="rounded-lg border border-border bg-surface p-5">
                        <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                          How we approach it
                        </p>
                        <p className="mt-2.5 text-[0.9375rem] text-foreground/90">
                          {service.approach}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                        What you get
                      </p>
                      <ul className="mt-3 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                        {service.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-start gap-2.5 border-b border-border py-2.5 text-sm text-foreground/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-brand"
                            />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              </div>
            </Container>
          </Section>
        )
      })}

      <Section tone="ink" space="lg">
        <Container>
          <Reveal className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 className="display mt-3 text-3xl sm:text-4xl">
                The same six stages, whatever we build.
              </h2>
            </div>
            <p className="max-w-md text-[1.0625rem] text-muted-foreground lg:pb-1.5 lg:text-right">
              A five-page website and a full system follow the same path — one
              just takes longer than the other.
            </p>
          </Reveal>
          <ProcessTrack />
        </Container>
      </Section>

      <CTABand />
    </>
  )
}
