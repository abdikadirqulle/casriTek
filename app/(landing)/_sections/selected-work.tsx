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
    <Section tone="ink" space="xl" id="work">
      <Container>
        <SectionHeader
          eyebrow="Selected work"
          title="Systems institutions and businesses run on."
          lede="Planning and custodial systems for public institutions, and products built around a specialised industry workflow."
          actions={<ArrowLink href="/work">All work</ArrowLink>}
        />

        <div className="mt-16 space-y-20 sm:mt-20 lg:space-y-28">
          {lead.map((item, i) => (
            <Reveal key={item.slug}>
              <WorkCardFeatured item={item} index={i} priority={i === 0} />
            </Reveal>
          ))}
        </div>

        {rest.length ? (
          <ul className="mt-20 grid gap-x-10 gap-y-14 border-t border-border pt-16 sm:grid-cols-2 lg:mt-28">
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
