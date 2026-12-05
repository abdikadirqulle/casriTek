import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container, Eyebrow, IconTile } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { TeamAtWork } from "@/components/illustrations/team-at-work"
import { audiences, company } from "@/content/company"

export function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface">
        <Container>
          <div className="grid items-center gap-12 pb-28 pt-12 sm:pb-32 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-36 lg:pt-20">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow>{company.tagline}</Eyebrow>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="display mt-6 text-[2rem] sm:text-5xl lg:text-[2.875rem]">
                  The website your customers see.{" "}
                  <span className="text-brand-text">
                    The software your team runs on.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={110}>
                <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                  CasriTek is a Somalia-based ICT solutions and consultancy
                  company. We design websites, build mobile apps and custom
                  software, produce reports and publications, and advise
                  businesses, government institutions and NGOs on technology.
                </p>
              </Reveal>

              <Reveal delay={160}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild size="xl">
                    <Link href="/contact">
                      Start a Project
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild size="xl" variant="outline">
                    <Link href="/portfolio">Our portfolio</Link>
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-6 lg:pl-4">
              <TeamAtWork className="h-auto w-full" />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Industries we serve — rides up over the foot of the hero. */}
      <div className="relative z-10 -mt-16 sm:-mt-20">
        <Container>
          <Reveal>
            <ul className="grid gap-px overflow-hidden rounded-[0.875rem] border border-border bg-border shadow-frame sm:grid-cols-2 lg:grid-cols-5">
              {audiences.map((a, i) => (
                <li
                  key={a.title}
                  className={
                    "flex gap-4 bg-surface p-5 lg:flex-col lg:gap-3 " +
                    (i === audiences.length - 1 ? "sm:col-span-2 lg:col-span-1" : "")
                  }
                >
                  <IconTile>
                    <Icon name={a.icon} />
                  </IconTile>
                  <div>
                    <h2 className="font-semibold leading-snug text-foreground">
                      {a.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">{a.short}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </div>
    </>
  )
}
