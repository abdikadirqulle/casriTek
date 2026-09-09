import type { Metadata } from "next"

import { Section, Container } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { ClientLogos } from "@/components/blocks/client-logos"
import { company, values, audiences } from "@/content/company"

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

export default function AboutPage() {
  return (
    <>
      <Section tone="paper" space="lg" className="border-b border-border">
        <Container>
          <Reveal>
            <p className="eyebrow text-brand">About</p>
            <h1 className="display mt-6 max-w-4xl text-[2.75rem] sm:text-6xl lg:text-7xl">
              An ICT consultancy built around how institutions actually work.
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              {company.positioning} We are based in {company.location.display},
              and we work with the organisations that have to keep records
              accurately, report on them reliably, and account for them publicly.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Positioning */}
      <Section tone="paper" space="xl">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="eyebrow text-muted-foreground">What we do</h2>
                <div className="mt-6 max-w-prose space-y-6 text-lg leading-relaxed text-foreground/90">
                  <p>
                    Casritek is an ICT solutions and consultancy company. We are
                    brought in when an organisation&apos;s process has outgrown
                    the way it is recorded — when case files, inmate registers,
                    student records or operational data live in ledgers, folders
                    and individual spreadsheets, and nobody can answer a question
                    about the whole picture without a week of manual collation.
                  </p>
                  <p>
                    Our work spans the full arc of that problem: analysing how
                    the process is really performed, specifying what a system
                    must do, designing and building it, deploying it into the
                    environment the institution can genuinely operate, and
                    training the staff who will run it.
                  </p>
                  <p>
                    We are deliberate about scope. A system that a client cannot
                    maintain is not a success, however impressive the
                    demonstration. We would rather deliver something narrower
                    that stays in daily use.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <Reveal delay={80}>
                <h2 className="eyebrow text-muted-foreground">Who we work with</h2>
                <ul className="mt-6 border-t border-border">
                  {audiences.map((a) => (
                    <li
                      key={a}
                      className="border-b border-border py-4 text-lg text-foreground"
                    >
                      {a}
                    </li>
                  ))}
                </ul>

                <h2 className="eyebrow mt-12 text-muted-foreground">Based in</h2>
                <address className="mt-5 space-y-1 not-italic text-muted-foreground">
                  <p className="text-lg text-foreground">
                    {company.location.display}
                  </p>
                  <p>
                    <a
                      href={`mailto:${company.email}`}
                      className="transition-colors hover:text-brand"
                    >
                      {company.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`tel:${company.phoneHref}`}
                      className="transition-colors hover:text-brand"
                    >
                      {company.phone}
                    </a>
                  </p>
                </address>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision / Goal */}
      <Section tone="ink" space="xl">
        <Container>
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
            {[
              {
                label: "Mission",
                body: "To give institutions and organisations information systems they can rely on and operate themselves — built on an honest understanding of how their work is actually done.",
              },
              {
                label: "Vision",
                body: "A region where public services run on systems that are designed, built and maintained locally, by people accountable to the institutions using them.",
              },
              {
                label: "Goal",
                body: "To close the distance between what an organisation needs and what technology delivers to it — through analysis first, restraint in scope, and capability that stays behind after handover.",
              },
            ].map((block, i) => (
              <Reveal
                key={block.label}
                delay={i * 70}
                className="bg-background p-8 sm:p-10"
              >
                <h2 className="display text-3xl text-foreground">
                  {block.label}
                </h2>
                <p className="mt-5 text-muted-foreground">{block.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* How we work */}
      <Section tone="paper" space="xl" id="how-we-work" className="scroll-mt-20">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow text-brand">How we work</p>
            <h2 className="display mt-6 text-4xl sm:text-5xl lg:text-6xl">
              Six stages, each with something you can sign off.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Institutions cannot plan around a progress percentage. Every stage
              below produces an artefact — a process map, a specification, a
              working increment — that the client reviews before the next stage
              begins.
            </p>
          </div>
          <ProcessTrack />
        </Container>
      </Section>

      {/* Values */}
      <Section tone="sunken" space="xl" rule>
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="eyebrow text-brand">Values</p>
                <h2 className="display mt-6 text-4xl sm:text-5xl">
                  What we hold ourselves to.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <ul className="border-t border-border">
                {values.map((v, i) => (
                  <Reveal
                    as="li"
                    key={v.name}
                    delay={Math.min(i, 4) * 60}
                    className="grid gap-3 border-b border-border py-7 sm:grid-cols-12 sm:gap-8"
                  >
                    <h3 className="text-xl font-medium text-foreground sm:col-span-4">
                      {v.name}
                    </h3>
                    <p className="text-muted-foreground sm:col-span-8">
                      {v.body}
                    </p>
                  </Reveal>
                ))}
              </ul>
              <Reveal className="mt-10">
                <ArrowLink href="/work">See how this shows up in our work</ArrowLink>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <ClientLogos />

      <CTABand />
    </>
  )
}
