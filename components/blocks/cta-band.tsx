import Link from "next/link"
import { Section, Container } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { company } from "@/content/company"

export function CTABand({
  title = "Tell us what you're building.",
  lede = "Send us the problem in a sentence or two — a process that isn't working, a system that needs replacing, a decision you need an independent view on. We'll tell you honestly whether we're the right people for it.",
}: {
  title?: string
  lede?: string
}) {
  return (
    <Section tone="ink" space="lg">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{lede}</p>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <Button asChild size="xl">
                <Link href="/contact">Start a Project</Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground lg:text-right">
              Or call{" "}
              <a
                href={`tel:${company.phoneHref}`}
                className="text-foreground underline underline-offset-4 hover:text-brand"
              >
                {company.phone}
              </a>
              {" · "}
              {company.location.display}
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
