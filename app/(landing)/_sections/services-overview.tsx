import Link from "next/link"
import { Section, Container, SectionHeader } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { services } from "@/content/services"

export function ServicesOverview() {
  return (
    <Section tone="paper" space="lg" id="services">
      <Container>
        <SectionHeader
          eyebrow="Capabilities"
          title="Seven ways we're brought in."
          lede="Most engagements start with a process that has outgrown the way it is recorded."
          actions={<ArrowLink href="/services">All services</ArrowLink>}
        />

        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal
              as="li"
              key={service.slug}
              delay={Math.min(i, 6) * 45}
              className="bg-background"
            >
              <Link
                href={`/services#${service.slug}`}
                className="group flex h-full flex-col p-5 transition-colors hover:bg-foreground/[0.02] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <Icon name={service.icon} className="size-5 text-brand-text" />
                  <span className="text-2xs tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-3.5 font-medium leading-snug text-foreground transition-colors group-hover:text-brand-text">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {service.short}
                </p>
              </Link>
            </Reveal>
          ))}

          {/* Fills the eighth cell so the grid closes cleanly. */}
          <Reveal as="li" delay={315} className="bg-surface-sunken">
            <Link
              href="/services"
              className="group flex h-full flex-col justify-between p-5 transition-colors hover:bg-foreground/[0.03] sm:p-6"
            >
              <p className="text-sm text-muted-foreground">
                Not sure which of these you need?
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors group-hover:text-brand-text">
                Compare all services
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Link>
          </Reveal>
        </ul>
      </Container>
    </Section>
  )
}
