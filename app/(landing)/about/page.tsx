import type { Metadata } from "next"

import { Section, Container, Eyebrow, SectionHeader, IconTile } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { ArrowLink } from "@/components/arrow-link"
import { Icon } from "@/components/icon"
import { CTABand } from "@/components/blocks/cta-band"
import { ProcessTrack } from "@/components/blocks/process-track"
import { Partners } from "@/components/blocks/partners"
import { ArchitectureDiagram } from "@/components/blocks/architecture-diagram"
import { company, values, audiences, vision, mission } from "@/content/company"

const description =
  "CasriTek is a Somalia-based ICT solutions and consultancy company, established in 2024, providing technology, design and advisory services to businesses, government institutions and NGOs."

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About · CasriTek", description, url: "/about" },
}

const direction = [
  { label: "Our vision", body: vision },
  { label: "Our mission", body: mission },
]

export default function AboutPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "About" }]}
        title="Empowering organisations through practical digital solutions."
        lede={`Established in ${company.founded}, CasriTek is a Somalia-based ICT solutions and consultancy company.`}
      />

      {/* Who we are */}
      <Section tone="paper" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Who we are</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
                Software development, creative design and technical expertise.
              </h2>
              <div className="mt-5 space-y-4 text-lg text-muted-foreground">
                <p>
                  CasriTek provides technology, design and advisory services to
                  businesses, government institutions, NGOs and organisations
                  across different industries.
                </p>
                <p>
                  We help our clients strengthen their digital presence,
                  improve operations, communicate effectively and grow. From a
                  modern website to a tailored software system or a
                  professionally designed annual report, we turn ideas and
                  organisational needs into practical solutions.
                </p>
              </div>
              <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-muted-foreground">Established</dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    {company.founded}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">We provide</dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    Technology, design and advisory
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Our ambition</dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    Serving clients across Somalia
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

      {/* Vision & mission */}
      <Section tone="ink" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Our direction"
            title="Vision and mission."
          />
          <ol className="mt-12 grid gap-5 lg:grid-cols-2">
            {direction.map((block, i) => (
              <Reveal
                as="li"
                key={block.label}
                delay={i * 70}
                className="card p-7 sm:p-9"
              >
                <span className="numeral text-[3.25rem] text-brand-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  {block.label}
                </h3>
                <p className="mt-3 text-lg text-muted-foreground">{block.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Core values */}
      <Section tone="paper" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="What we stand for"
            title="Our core values."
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
          </ul>
        </Container>
      </Section>

      {/* Industries */}
      <Section tone="sunken" space="lg" id="industries">
        <Container>
          <SectionHeader
            eyebrow="Industries we serve"
            title="Organisations of different sizes and sectors."
            lede="We adapt our approach to the goals, audiences and operating environment of each client."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {audiences.map((a, i) => (
              <Reveal
                as="li"
                key={a.title}
                delay={(i % 3) * 60}
                className={
                  "card p-6 sm:p-7 " + (i < 3 ? "lg:col-span-2" : "lg:col-span-3")
                }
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

      {/* Team */}
      <Section tone="paper" space="lg">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Our team</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
                A small professional team.
              </h2>
            </Reveal>
            <Reveal delay={80} className="space-y-4 text-lg text-muted-foreground lg:col-span-7">
              <p>
                CasriTek is built around a small professional team that brings
                together technology, design and problem-solving skills. Working
                collaboratively lets us adapt delivery to the needs of each
                client and bring in specialised expertise when a project
                requires it.
              </p>
              <p>
                We are committed to continuous learning, professional
                development and building solutions that create lasting value.
              </p>
              <ArrowLink href="/work" className="pt-2">
                See what the team has built
              </ArrowLink>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Approach */}
      <Section tone="sunken" space="lg" id="how-we-work">
        <Container>
          <SectionHeader
            eyebrow="Our approach"
            title="How a project runs."
            lede="A collaborative process that turns ideas into well-executed solutions."
          />
          <ProcessTrack />
        </Container>
      </Section>

      <Partners />
      <CTABand tone="sunken" />
    </>
  )
}
