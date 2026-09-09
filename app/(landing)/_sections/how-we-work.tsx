import { Section, Container, SectionHeader } from "@/components/section"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ArrowLink } from "@/components/arrow-link"

export function HowWeWork() {
  return (
    <Section tone="ink" space="lg" id="how-we-work">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="How a project runs."
          lede="Six stages, each ending in something you can look at and sign off. No surprises at the end."
          actions={<ArrowLink href="/about#how-we-work">Our approach</ArrowLink>}
        />
        <ProcessTrack />
      </Container>
    </Section>
  )
}
