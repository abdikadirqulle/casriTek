import Link from "next/link"
import { Section, Container, SectionHeader } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { services } from "@/content/services"

export function ServicesOverview() {
  return (
    <Section tone="paper" space="xl" id="services">
      <Container>
        <SectionHeader
          eyebrow="Capabilities"
          title="Seven ways we're usually brought in."
          lede="Most engagements start with a process that has outgrown the way it is recorded — and end with a system the client's own staff can run."
          actions={<ArrowLink href="/services">All services</ArrowLink>}
        />

        <ul className="mt-16 border-t border-border sm:mt-20">
          {services.map((service, i) => (
            <Reveal
              as="li"
              key={service.slug}
              delay={Math.min(i, 4) * 50}
              className="border-b border-border"
            >
              <Link
                href={`/services#${service.slug}`}
                className="group grid gap-4 py-8 transition-colors hover:bg-foreground/[0.02] sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:px-4 sm:-mx-4"
              >
                <span className="text-sm tabular-nums text-muted-foreground sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-medium text-foreground transition-colors group-hover:text-brand sm:col-span-5 sm:text-2xl">
                  {service.title}
                </h3>
                <p className="text-muted-foreground sm:col-span-6">
                  {service.problem}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
