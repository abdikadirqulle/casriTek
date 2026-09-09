import { Section, Container, SectionHeader } from "@/components/section"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ArrowLink } from "@/components/arrow-link"

export function HowWeWork() {
  return (
    <Section tone="ink" space="lg" id="how-we-work">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="Six stages. Each one ends in something you sign off."
          lede="Scope, cost and expectations stay in the same place because progress is an artefact, not a percentage."
          actions={<ArrowLink href="/about#how-we-work">Our approach</ArrowLink>}
        />
        <ProcessTrack />
      </Container>
    </Section>
  )
}
