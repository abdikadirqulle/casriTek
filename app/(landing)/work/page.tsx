import type { Metadata } from "next"
import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { CTABand } from "@/components/blocks/cta-band"
import { WorkCardFeatured, WorkCardStandard } from "@/components/blocks/work-card"
import { groupLabels, workByGroup } from "@/content/work"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Websites, software products and business systems built by Casritek — for companies, NGOs and government institutions.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work · Casritek",
    description:
      "Websites, software products and business systems built by Casritek.",
    url: "/work",
  },
}

export default function WorkPage() {
  const websites = workByGroup("websites")
  const products = workByGroup("products")
  const systems = workByGroup("systems")

  return (
    <>
      <Section tone="paper" space="md" className="border-b border-border">
        <Container>
          <Reveal>
            <Eyebrow>Work</Eyebrow>
            <h1 className="display mt-4 max-w-3xl text-[2.5rem] sm:text-5xl lg:text-6xl">
              Twelve projects, from websites to full systems.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Sites for businesses and ministries, products we built from
              scratch, and the systems running behind them.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Websites lead — the most immediately visual work. */}
      <Section tone="ink" space="lg">
        <Container>
          <GroupHeader group="websites" />
          <div className="mt-10 space-y-14 lg:space-y-16">
            {websites.slice(0, 3).map((item, i) => (
              <Reveal key={item.slug}>
                <WorkCardFeatured item={item} index={i} priority={i === 0} />
              </Reveal>
            ))}
          </div>
          {websites.length > 3 ? (
            <ul className="mt-14 grid gap-x-8 gap-y-12 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {websites.slice(3).map((item, i) => (
                <Reveal as="li" key={item.slug} delay={Math.min(i, 3) * 60}>
                  <WorkCardStandard item={item} />
                </Reveal>
              ))}
            </ul>
          ) : null}
        </Container>
      </Section>

      {/* Products */}
      <Section tone="paper" space="lg">
        <Container>
          <GroupHeader group="products" />
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={Math.min(i, 3) * 60}>
                <WorkCardStandard item={item} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Systems */}
      <Section tone="sunken" space="lg" rule>
        <Container>
          <GroupHeader group="systems" />
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {systems.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={Math.min(i, 3) * 60}>
                <WorkCardStandard item={item} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <CTABand
        title="Got a project in mind?"
        lede="A new website, a system that needs replacing, or something you're not sure how to scope yet. Tell us what you need."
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
