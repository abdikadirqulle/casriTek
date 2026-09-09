import type { Metadata } from "next"
import { Section, Container } from "@/components/section"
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
      <Section tone="paper" space="lg" className="border-b border-border">
        <Container>
          <Reveal>
            <p className="eyebrow text-brand-text">Work</p>
            <h1 className="display mt-6 max-w-3xl text-[2.75rem] sm:text-6xl lg:text-7xl">
              Systems in operational use.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Institutional systems first, then the products and websites. Screens
              from systems holding institutional records are not published here —
              a walkthrough is available on request.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Institutional systems — highest emphasis, full width. */}
      <Section tone="ink" space="xl">
        <Container>
          <GroupHeader group="institutional-systems" />
          <div className="mt-14 space-y-20 lg:space-y-28">
            {workByGroup("institutional-systems").map((item, i) => (
              <Reveal key={item.slug}>
                <WorkCardFeatured item={item} index={i} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Digital products — two up. */}
      <Section tone="paper" space="xl">
        <Container>
          <GroupHeader group="digital-products" />
          <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2">
            {workByGroup("digital-products").map((item, i) => (
              <Reveal as="li" key={item.slug} delay={Math.min(i, 3) * 70}>
                <WorkCardStandard item={item} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Websites — two up on a sunken ground. */}
      <Section tone="sunken" space="xl" rule>
        <Container>
          <GroupHeader group="websites" />
          <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2">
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
          <div className="mt-12 border-t border-border">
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
    <Reveal className="max-w-2xl">
      <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-5 text-lg text-muted-foreground">{lede}</p>
    </Reveal>
  )
}
