import { Section, Container, SectionHeader } from "@/components/section"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ArrowLink } from "@/components/arrow-link"

export function HowWeWork() {
  return (
    <Section tone="ink" space="xl" id="how-we-work">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="Discover, define, design, build, deploy, support."
          lede="A sequence, not a slogan. Each stage has an output the client signs off before the next one starts — which is what keeps scope, cost and expectations in the same place."
          actions={<ArrowLink href="/about#how-we-work">More on our approach</ArrowLink>}
        />
        <ProcessTrack />
      </Container>
    </Section>
  )
}
