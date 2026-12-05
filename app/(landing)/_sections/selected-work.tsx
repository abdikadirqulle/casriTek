import { Section, Container, SectionHeader } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { ProjectCard } from "@/components/blocks/work-card"
import { featuredWork, work } from "@/content/work"

export function SelectedWork() {
  return (
    <Section tone="paper" space="lg" id="work">
      <Container>
        <SectionHeader
          eyebrow="Selected work"
          title="Work you can open and look at."
          lede={`${featuredWork.length} of the ${work.length} projects in our portfolio. Websites for businesses and institutions, and custom digital systems.`}
          actions={<ArrowLink href="/portfolio">Our portfolio</ArrowLink>}
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredWork.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={(i % 3) * 70}>
              <ProjectCard item={item} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
