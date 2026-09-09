import type { Metadata } from "next"
import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { CTABand } from "@/components/blocks/cta-band"
import {
  WorkCardFeatured,
  WorkCardStandard,
  WorkRow,
} from "@/components/blocks/work-card"
import { groupLabels, groupOrder, workByGroup } from "@/content/work"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Institutional systems, digital products and government websites delivered by Casritek — including APAMS, the Kismayo Prison Management System, MaragCloud and Trackly.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work · Casritek",
    description:
      "Institutional systems, digital products and government websites delivered by Casritek.",
    url: "/work",
  },
}

export default function WorkPage() {
  return (
    <>
      <Section tone="paper" space="md" className="border-b border-border">
        <Container>
          <Reveal>
            <Eyebrow>Work</Eyebrow>
            <h1 className="display mt-4 max-w-3xl text-[2.5rem] sm:text-5xl lg:text-6xl">
              Systems in operational use.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Twelve projects across institutional systems, products and websites.
              Screens holding institutional records are shown on request.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Institutional systems — highest emphasis, full width. */}
      <Section tone="ink" space="lg">
        <Container>
          <GroupHeader group="institutional-systems" />
          <div className="mt-10 space-y-14 lg:space-y-16">
            {workByGroup("institutional-systems").map((item, i) => (
              <Reveal key={item.slug}>
                <WorkCardFeatured item={item} index={i} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Digital products — two up. */}
      <Section tone="paper" space="lg">
        <Container>
          <GroupHeader group="digital-products" />
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {workByGroup("digital-products").map((item, i) => (
              <Reveal as="li" key={item.slug} delay={Math.min(i, 3) * 70}>
                <WorkCardStandard item={item} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Websites — two up on a sunken ground. */}
      <Section tone="sunken" space="lg" rule>
        <Container>
          <GroupHeader group="websites" />
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {workByGroup("websites").map((item, i) => (
              <Reveal as="li" key={item.slug} delay={i * 70}>
                <WorkCardStandard item={item} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Additional client work — compact rows. */}
      <Section tone="paper" space="lg">
        <Container>
          <GroupHeader group="client-work" />
          <div className="mt-8 border-t border-border">
            {workByGroup("client-work").map((item) => (
              <Reveal key={item.slug}>
                <WorkRow item={item} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand
        title="Have a system that needs building or replacing?"
        lede="Tell us what the process looks like today and where it breaks. We'll tell you what it would realistically take — before you commit to anything."
      />
    </>
  )
}

function GroupHeader({ group }: { group: keyof typeof groupLabels }) {
  const { title, lede } = groupLabels[group]
  return (
    <Reveal className="flex flex-col gap-3 border-b border-border pb-5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
      <h2 className="display shrink-0 text-2xl sm:text-3xl">{title}</h2>
      <p className="max-w-xl text-sm text-muted-foreground lg:text-right">
        {lede}
      </p>
    </Reveal>
  )
}
