import type { Metadata } from "next"

import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ClientLogos } from "@/components/blocks/client-logos"
import { CapabilityList, IconRows } from "@/components/blocks/capability-list"
import { ArchitectureDiagram } from "@/components/blocks/architecture-diagram"
import { company, values, audiences, capabilities } from "@/content/company"

export const metadata: Metadata = {
  title: "About",
  description:
    "Casritek is an ICT solutions and consultancy firm in Kismayo, Somalia, working with government institutions, NGOs, development organisations and businesses.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · Casritek",
    description:
      "Casritek is an ICT solutions and consultancy firm in Kismayo, Somalia, working with government institutions, NGOs, development organisations and businesses.",
    url: "/about",
  },
}

const positioning = [
  { label: "Founded in", value: company.location.display },
  { label: "Focus", value: "Public-sector & institutional systems" },
  { label: "Engagement", value: "Analysis through to support" },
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
                  Built around how institutions actually work.
                </h1>
                <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                  {company.positioning} We work with organisations that must keep
                  records accurately, report on them reliably and account for
                  them publicly.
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
                Analysis first, then the system.
              </h2>
            </div>
            <p className="max-w-md text-[1.0625rem] text-muted-foreground lg:pb-1.5 lg:text-right">
              We are brought in when a process has outgrown the way it is
              recorded — records spread across ledgers, folders and spreadsheets.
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
                  Different mandates, the same underlying need: records that can
                  be trusted and reported on.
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
                body: "Information systems institutions can rely on and operate themselves.",
              },
              {
                label: "Vision",
                body: "Public services running on systems designed, built and maintained locally.",
              },
              {
                label: "Goal",
                body: "Close the distance between what an organisation needs and what technology delivers.",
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
                Six stages, each with something you sign off.
              </h2>
            </div>
            <p className="max-w-md text-[1.0625rem] text-muted-foreground lg:pb-1.5 lg:text-right">
              Progress is an artefact you can review, not a percentage in a
              status report.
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
                  What we hold ourselves to.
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

      <ClientLogos />
      <CTABand />
    </>
  )
}
