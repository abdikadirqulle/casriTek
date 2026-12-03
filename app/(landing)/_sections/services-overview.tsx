import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Section, Container, SectionHeader, IconTile } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { services } from "@/content/services"

export function ServicesOverview() {
  return (
    <Section tone="sunken" space="lg" id="services">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="What we do"
          title="Six core services."
          lede="Technology, creativity and professional expertise, combined to help organisations reach their goals."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={(i % 3) * 60}>
              <Link
                href={`/services#${service.slug}`}
                className="card card-lift group flex h-full flex-col p-6 sm:p-7"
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
        </ul>

        <p className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-muted-foreground">
          Not sure which one you need?
          <ArrowLink href="/contact">Tell us the problem</ArrowLink>
        </p>
      </Container>
    </Section>
  )
}
