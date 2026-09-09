import { Section, Container, SectionHeader } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import {
  WorkCardFeatured,
  WorkCardStandard,
} from "@/components/blocks/work-card"
import { featuredWork } from "@/content/work"

export function SelectedWork() {
  // The three strongest lead full-width; the remainder share a row so the
  // section keeps its hierarchy without running the page long.
  const lead = featuredWork.slice(0, 3)
  const rest = featuredWork.slice(3)

  return (
    <Section tone="ink" space="lg" id="work">
      <Container>
        <SectionHeader
          eyebrow="Selected work"
          title="Systems institutions and businesses run on."
          lede="Planning and custodial systems for public institutions, and products built around a specialised industry workflow."
          actions={<ArrowLink href="/work">All work</ArrowLink>}
        />

        <div className="mt-10 space-y-14 lg:space-y-16">
          {lead.map((item, i) => (
            <Reveal key={item.slug}>
              <WorkCardFeatured item={item} index={i} priority={i === 0} />
            </Reveal>
          ))}
        </div>

        {rest.length ? (
          <ul className="mt-14 grid gap-x-8 gap-y-12 border-t border-border pt-10 sm:grid-cols-2">
            {rest.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={i * 70}>
                <WorkCardStandard item={item} />
              </Reveal>
            ))}
          </ul>
        ) : null}
      </Container>
    </Section>
  )
}
