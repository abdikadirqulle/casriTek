import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Section, Container, Eyebrow } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { PlanningSession } from "@/components/illustrations/planning-session"
import { work } from "@/content/work"

const points = [
  "Design and engineering in one team",
  "Built around how you already work",
  "Fast on phones and slow connections",
  "Training and handover included",
]

export function AboutIntro() {
  return (
    <Section tone="paper" space="lg">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative pb-7 lg:col-span-6">
            <PlanningSession className="h-auto w-full" />
            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-xl bg-brand px-6 py-4 text-brand-foreground shadow-frame-lg">
              <p className="numeral text-5xl">{work.length}</p>
              <p className="text-sm font-semibold leading-snug">
                projects in
                <br />
                the portfolio
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-6">
            <Eyebrow>About Casritek</Eyebrow>
            <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.75rem]">
              One team for the part people see and the part that does the work.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Some clients come to us for a website that finally does them
              justice. Others need software to replace a pile of spreadsheets.
              Often it&apos;s both, and we would rather build both than hand
              half the job to someone else.
            </p>

            <ul className="mt-7 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-[0.9375rem] font-medium text-foreground"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <Button asChild size="lg" variant="ink" className="mt-9">
              <Link href="/about">
                More about us
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
