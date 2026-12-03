import { Section, Container, SectionHeader } from "@/components/section"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ArrowLink } from "@/components/arrow-link"

export function HowWeWork() {
  return (
    <Section tone="sunken" space="lg" id="how-we-work">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="A clear process, from first conversation to handover."
          lede="We work the same way whether it is a website, a software application, a publication or a consultancy assignment."
          actions={<ArrowLink href="/about#how-we-work">Our approach</ArrowLink>}
        />
        <ProcessTrack />
      </Container>
    </Section>
  )
}
