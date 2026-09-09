import type { Metadata } from "next"

import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { Partners } from "@/components/blocks/partners"
import { CapabilityList, IconRows } from "@/components/blocks/capability-list"
import { ArchitectureDiagram } from "@/components/blocks/architecture-diagram"
import { company, values, audiences, capabilities } from "@/content/company"

export const metadata: Metadata = {
  title: "About",
  description:
    "Casritek is a digital and software agency in Kismayo, Somalia, building websites, software and systems for businesses, NGOs and government institutions.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · Casritek",
    description:
      "Casritek is a digital and software agency in Kismayo, Somalia, building websites, software and systems for businesses, NGOs and government institutions.",
    url: "/about",
  },
}

const positioning = [
  { label: "Based in", value: company.location.display },
  { label: "We build", value: "Websites, software & systems" },
  { label: "We work with", value: "Businesses, NGOs & government" },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero — headline left, system schematic right. */}
      <Section tone="paper" space="lg" className="border-b border-border">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow>About Casritek</Eyebrow>
                <h1 className="display mt-4 text-[2.5rem] sm:text-5xl lg:text-6xl">
                  We help organisations use technology properly.
                </h1>
                <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                  Casritek is a digital and software agency in Kismayo. We build
                  websites, software and systems for businesses, NGOs and
                  government institutions — whatever helps them work better and
                  serve people well.
                </p>
              </Reveal>

              <Reveal delay={80}>
                <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-border pt-6 sm:grid-cols-3">
                  {positioning.map((p) => (
                    <div key={p.label}>
                      <dt className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                        {p.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-foreground">
                        {p.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <Reveal delay={140}>
                <ArchitectureDiagram />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* What we do — two lines, then four visual capability points. */}
      <Section tone="paper" space="lg">
        <Container>
          <Reveal className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="display mt-3 text-3xl sm:text-4xl">
                Design and build, end to end.
              </h2>
            </div>
            <p className="max-w-md text-[1.0625rem] text-muted-foreground lg:pb-1.5 lg:text-right">
              Some clients need a website that finally does them justice. Others
              need software that replaces a pile of spreadsheets. Often both.
            </p>
          </Reveal>

          <CapabilityList items={capabilities} columns={4} className="mt-8" />
        </Container>
      </Section>

      {/* Who we work with */}
      <Section tone="sunken" space="lg" rule>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>Who we work with</Eyebrow>
                <h2 className="display mt-3 text-3xl sm:text-4xl">
                  Four kinds of client.
                </h2>
                <p className="mt-4 text-muted-foreground">
                  A shop and a ministry want different things. Both want
                  something that works and that they can keep running.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <IconRows items={audiences} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision / Goal — one sentence each. */}
      <Section tone="ink" space="lg">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
            {[
              {
                label: "Mission",
                body: "Build technology organisations can rely on — and run themselves.",
              },
              {
                label: "Vision",
                body: "A region where good software is designed and built locally.",
              },
              {
                label: "Goal",
                body: "Close the gap between what an organisation needs and what it actually gets.",
              },
            ].map((block, i) => (
              <Reveal
                key={block.label}
                delay={i * 60}
                className="bg-background p-6 sm:p-7"
              >
                <p className="eyebrow text-brand-text">{block.label}</p>
                <p className="mt-3 text-lg leading-snug text-foreground">
                  {block.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* How we work */}
      <Section tone="paper" space="lg" id="how-we-work" className="scroll-mt-20">
        <Container>
          <Reveal className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 className="display mt-3 text-3xl sm:text-4xl">
                How a project runs.
              </h2>
            </div>
            <p className="max-w-md text-[1.0625rem] text-muted-foreground lg:pb-1.5 lg:text-right">
              Every stage ends in something you can look at and approve, so you
              always know where the project is.
            </p>
          </Reveal>
          <ProcessTrack />
        </Container>
      </Section>

      {/* Values */}
      <Section tone="sunken" space="lg" rule>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>Values</Eyebrow>
                <h2 className="display mt-3 text-3xl sm:text-4xl">
                  How we work.
                </h2>
                <div className="mt-6">
                  <ArrowLink href="/work">See it in our work</ArrowLink>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <ul className="border-t border-border">
                {values.map((v, i) => (
                  <Reveal
                    as="li"
                    key={v.name}
                    delay={Math.min(i, 4) * 50}
                    className="flex items-start gap-4 border-b border-border py-4 sm:gap-6"
                  >
                    <Icon
                      name={v.icon}
                      className="mt-0.5 size-5 shrink-0 text-brand-text"
                    />
                    <div className="grid gap-1 sm:grid-cols-12 sm:gap-6">
                      <h3 className="font-medium text-foreground sm:col-span-4">
                        {v.name}
                      </h3>
                      <p className="text-sm text-muted-foreground sm:col-span-8">
                        {v.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Partners />
      <CTABand />
    </>
  )
}
