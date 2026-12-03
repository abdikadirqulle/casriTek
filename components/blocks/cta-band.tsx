import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"
import { Container } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { NodeField } from "@/components/node-field"
import { company } from "@/content/company"
import { cn } from "@/lib/utils"

export function CTABand({
  title = "Tell us what you need.",
  lede = "A new website, software for your team, or something you're still working out. A sentence or two is enough to start.",
  tone = "paper",
}: {
  title?: string
  lede?: string
  /** Ground the panel sits on — match the section above it. */
  tone?: "paper" | "sunken"
}) {
  return (
    <section
      className={cn(
        "pb-16 sm:pb-20 lg:pb-24",
        tone === "sunken" ? "bg-surface-sunken" : "bg-background"
      )}
    >
      <Container>
        <Reveal className="on-ink relative isolate overflow-hidden rounded-2xl bg-background px-6 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <NodeField className="-bottom-72 -left-60 size-[30rem]" />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-text">Start a project</p>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-lg text-lg text-muted-foreground">{lede}</p>
            </div>
            <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Start a Project
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </Button>
              </div>
              <a
                href={`tel:${company.phoneHref}`}
                className="inline-flex items-center gap-2 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
              >
                <Phone className="size-4 text-brand-text" aria-hidden="true" />
                Or call {company.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
