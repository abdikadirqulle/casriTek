import Link from "next/link"
import { Section, Container } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { company } from "@/content/company"

export function CTABand({
  title = "Tell us what you're building.",
  lede = "A broken process, a system that needs replacing, or a proposal you need an independent view on. One or two sentences is enough to start.",
}: {
  title?: string
  lede?: string
}) {
  return (
    <Section tone="ink" space="md">
      <Container>
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="display text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] text-muted-foreground">
              {lede}
            </p>
          </div>
          <div className="flex flex-col justify-end gap-4 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">Start a Project</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground lg:text-right">
              Or call{" "}
              <a
                href={`tel:${company.phoneHref}`}
                className="text-foreground underline underline-offset-4 hover:text-brand-text"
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
