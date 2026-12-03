import { Section, Container, SectionHeader } from "@/components/section"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ArrowLink } from "@/components/arrow-link"

export function HowWeWork() {
  return (
    <Section tone="sunken" space="lg" id="how-we-work">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="Six stages. Something to sign off at each one."
          lede="You see the project at every step, so nothing arrives as a surprise at the end."
          actions={<ArrowLink href="/about#how-we-work">Our approach</ArrowLink>}
        />
        <ProcessTrack />
      </Container>
    </Section>
  )
}
