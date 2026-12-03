import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Section, Container, Eyebrow } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { PlanningSession } from "@/components/illustrations/planning-session"
import { company } from "@/content/company"
import { work } from "@/content/work"

const points = [
  "Software development",
  "Creative design",
  "Technical advisory",
  "Training and handover",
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
            <Eyebrow>About CasriTek</Eyebrow>
            <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
              Technology, design and advice from one team.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Established in {company.founded}, CasriTek brings software
              development, creative design and technical expertise together.
              From a modern website to a tailored software system or a
              professionally designed annual report, we turn ideas and
              organisational needs into practical solutions.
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
