import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Section, Container, SectionHeader, IconTile } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { services } from "@/content/services"

export function ServicesOverview() {
  return (
    <Section tone="sunken" space="lg" id="services">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="What we do"
          title="Seven services, one way of working."
          lede="Design and build come first. Analysis, advice and training are there to make the build go right."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={(i % 4) * 60}>
              <Link
                href={`/services#${service.slug}`}
                className="card card-lift group flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between">
                  <IconTile>
                    <Icon name={service.icon} />
                  </IconTile>
                  <span className="numeral text-3xl text-ink-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                  {service.short}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand-text">
                  Learn more
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}

          {/* Eighth cell: closes the grid and catches the undecided. */}
          <Reveal as="li" delay={180}>
            <Link
              href="/contact"
              className="on-ink group flex h-full flex-col justify-between rounded-[0.875rem] bg-background p-6"
            >
              <h3 className="text-lg font-semibold leading-snug tracking-tight">
                Not sure which one you need?
              </h3>
              <div>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                  Describe the problem and we&apos;ll tell you where we&apos;d
                  start.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-text">
                  Ask us
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </ul>
      </Container>
    </Section>
  )
}
