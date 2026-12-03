import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Section, Container, Eyebrow, SectionHeader, IconTile } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { Partners } from "@/components/blocks/partners"
import { ArchitectureDiagram } from "@/components/blocks/architecture-diagram"
import { values, audiences } from "@/content/company"

export const metadata: Metadata = {
  title: "About",
  description:
    "Casritek is a digital and software agency building websites, software and systems for businesses, NGOs and government institutions.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · Casritek",
    description:
      "Casritek is a digital and software agency building websites, software and systems for businesses, NGOs and government institutions.",
    url: "/about",
  },
}

const direction = [
  {
    label: "Mission",
    body: "Build technology organisations can rely on, and can run themselves.",
  },
  {
    label: "Vision",
    body: "A region where good software is designed and built locally.",
  },
  {
    label: "Goal",
    body: "Close the gap between what an organisation needs and what it actually gets.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "About" }]}
        title="We help organisations use technology properly."
        lede="Casritek is a digital and software agency. We build websites, software and systems for businesses, NGOs, government institutions and schools."
      />

      {/* Who we are */}
      <Section tone="paper" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Who we are</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
                A small team that designs it, builds it and keeps it running.
              </h2>
              <div className="mt-5 space-y-4 text-lg text-muted-foreground">
                <p>
                  Most of what we do falls into two kinds of job. The first is
                  the public side: a website that shows an organisation as it
                  really is and loads quickly on a phone. The second is the
                  working side: the software a team signs in to every morning
                  to do its job.
                </p>
                <p>
                  We do both under one roof, which matters more than it sounds.
                  The people designing your site are the same people who know
                  how the system behind it stores its data.
                </p>
              </div>
              <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted-foreground">We build</dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    Websites, software and systems
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">We work with</dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    Businesses, NGOs, government and schools
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <ArchitectureDiagram />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision / Goal */}
      <Section tone="ink" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Our direction"
            title="What we're here to do."
          />
          <ol className="mt-12 grid gap-5 lg:grid-cols-3">
            {direction.map((block, i) => (
              <Reveal
                as="li"
                key={block.label}
                delay={i * 70}
                className="card p-7 sm:p-8"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-brand text-lg font-semibold text-brand-foreground">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {block.label}
                </h3>
                <p className="mt-2 text-lg leading-snug text-muted-foreground">
                  {block.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Who we work with */}
      <Section tone="sunken" space="lg">
        <Container>
          <SectionHeader
            eyebrow="Who we work with"
            title="Four kinds of client."
            lede="A shop and a ministry want different things. Both want something that works and that they can keep running."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a, i) => (
              <Reveal
                as="li"
                key={a.title}
                delay={i * 60}
                className="card p-6"
              >
                <IconTile>
                  <Icon name={a.icon} />
                </IconTile>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {a.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                  {a.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="paper" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="What we stand for"
            title="Five things we hold ourselves to."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.name}
                delay={(i % 3) * 60}
                className="rounded-[0.875rem] bg-surface-sunken p-6 sm:p-7"
              >
                <IconTile>
                  <Icon name={v.icon} />
                </IconTile>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {v.name}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                  {v.body}
                </p>
              </Reveal>
            ))}
            <Reveal as="li" delay={120}>
              <Link
                href="/work"
                className="on-ink group flex h-full flex-col justify-between rounded-[0.875rem] bg-background p-6 sm:p-7"
              >
                <h3 className="text-lg font-semibold leading-snug tracking-tight">
                  Easier to show than to say.
                </h3>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-text">
                  See it in our work
                  <ArrowRight
                    className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          </ul>
        </Container>
      </Section>

      {/* How we work */}
      <Section tone="sunken" space="lg" id="how-we-work">
        <Container>
          <SectionHeader
            eyebrow="How we work"
            title="How a project runs."
            lede="Every stage ends in something you can look at and approve, so you always know where the project is."
          />
          <ProcessTrack />
        </Container>
      </Section>

      <Partners />
      <CTABand tone="sunken" />
    </>
  )
}
