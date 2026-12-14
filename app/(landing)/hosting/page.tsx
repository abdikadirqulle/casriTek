import type { Metadata } from "next"
import { Check } from "lucide-react"

import {
  Section,
  Container,
  SectionHeader,
  IconTile,
  Eyebrow,
} from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { HostingStack } from "@/components/illustrations/hosting-stack"
import { WaitlistForm } from "@/components/blocks/waitlist-form"
import { ComingSoonBadge } from "../_sections/hosting-teaser"
import { hosting } from "@/content/hosting"

const description =
  "Domain registration and web hosting from CasriTek, coming in 2027. Join the waitlist to hear when the services launch."

export const metadata: Metadata = {
  title: "Domain & Hosting — Coming 2027",
  description,
  alternates: { canonical: "/hosting" },
  openGraph: {
    title: "Domain & Hosting — Coming 2027 · CasriTek",
    description,
    url: "/hosting",
  },
}

export default function HostingPage() {
  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Services", href: "/services" },
          { name: "Domain & Hosting" },
        ]}
        title="Domain registration and web hosting, coming in 2027."
        lede="We're adding domains and hosting to our services. They aren't available yet — join the waitlist and we'll email you when they launch."
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ComingSoonBadge />
          <Button asChild size="lg">
            <a href="#waitlist">Join the waitlist</a>
          </Button>
        </div>
      </PageBanner>

      <Section tone="paper" space="lg">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>What&apos;s coming</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
                Your website, its address and its hosting — with one team.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                {hosting.summary}
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7">
              <div className="card p-4 sm:p-8">
                <HostingStack className="h-auto w-full" />
              </div>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-6 lg:grid-cols-2">
            {hosting.offers.map((offer, i) => (
              <Reveal
                as="li"
                key={offer.slug}
                delay={i * 80}
                className="card flex flex-col p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <IconTile>
                    <Icon name={offer.icon} />
                  </IconTile>
                  <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {hosting.launch}
                  </span>
                </div>
                <h3 className="display mt-5 text-2xl">{offer.title}</h3>
                <p className="mt-3 text-muted-foreground">{offer.body}</p>
                <p className="eyebrow mt-6 text-muted-foreground">
                  What we&apos;re planning
                </p>
                <ul className="mt-3 space-y-2.5">
                  {offer.planned.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[0.9375rem] text-foreground"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-brand-text"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="sunken" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="Why it matters"
            title="Built for businesses and organisations."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hosting.benefits.map((b, i) => (
              <Reveal
                as="li"
                key={b.title}
                delay={i * 60}
                className="card card-lift p-6"
              >
                <IconTile>
                  <Icon name={b.icon} />
                </IconTile>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                  {b.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                  {b.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="paper" space="lg" id="waitlist" className="scroll-mt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Waitlist</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
                Hear first when we launch.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Leave your email and we&apos;ll tell you when domain
                registration and web hosting are available in {hosting.launch}.
              </p>
            </Reveal>
            <Reveal delay={100} className="lg:col-span-7">
              <div className="card p-6 sm:p-8">
                <WaitlistForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
