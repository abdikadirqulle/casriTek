import { Section, Container, SectionHeader } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { ProjectCard } from "@/components/blocks/work-card"
import { featuredWork } from "@/content/work"
import { SelectedWorkGrid } from "./selected-work-grid"

export function SelectedWork() {
  return (
    <Section tone="paper" space="lg" id="work">
      <Container>
        <SectionHeader
          eyebrow="Selected work"
          title="Work you can open and look at."
          lede={`${featuredWork.length} featured projects from a portfolio of 20+. Websites for businesses and institutions, and custom digital systems.`}
          actions={<ArrowLink href="/portfolio">Our portfolio</ArrowLink>}
        />

        <SelectedWorkGrid total={featuredWork.length}>
          {featuredWork.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={(i % 3) * 70}>
              <ProjectCard item={item} />
            </Reveal>
          ))}
        </SelectedWorkGrid>
      </Container>
    </Section>
  )
}
