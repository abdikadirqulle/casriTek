import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Section, Container, Eyebrow, IconTile } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { HostingStack } from "@/components/illustrations/hosting-stack"
import { hosting } from "@/content/hosting"

/** Announces domain registration and web hosting — not yet available. */
export function HostingTeaser() {
  return (
    <Section tone="sunken" space="lg" id="hosting">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <ComingSoonBadge />
            <Eyebrow className="mt-6">New services</Eyebrow>
            <h2 className="display mt-4 max-w-xl text-3xl sm:text-4xl lg:text-[2.25rem]">
              {hosting.title}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              {hosting.summary}
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {hosting.offers.map((offer) => (
                <li key={offer.slug} className="card p-5">
                  <IconTile>
                    <Icon name={offer.icon} />
                  </IconTile>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                    {offer.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                    {offer.short}
                  </p>
                </li>
              ))}
            </ul>

            <Button asChild size="lg" className="mt-8">
              <Link href="/hosting">
                Learn More
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="card p-4 sm:p-8">
              <HostingStack className="h-auto w-full" />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}

export function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <span
      className={
        "inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/[0.12] px-3.5 py-1.5 text-sm font-semibold text-brand-text " +
        (className ?? "")
      }
    >
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-brand" />
      </span>
      {hosting.badge}
    </span>
  )
}
