import Link from "next/link"
import { Container } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { audiences } from "@/content/company"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      {/* One restrained wash, anchored top-left, to give the plate depth. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_0%_0%,hsl(var(--brand)/0.07)_0%,transparent_60%)]"
      />

      <Container>
        <div className="grid gap-16 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:py-32">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-brand">
                ICT Solutions &amp; Consultancy · Kismayo, Somalia
              </p>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="display mt-6 text-[2.75rem] sm:text-6xl lg:text-7xl">
                Systems that public institutions can actually run.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl">
                Casritek analyses how the work is really done, then builds the
                software that supports it — case management, records, reporting
                and the websites institutions are judged by. We stay through
                training and handover so the capability remains with your team.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button asChild size="xl">
                  <Link href="/contact">Start a Project</Link>
                </Button>
                <Button asChild size="xl" variant="outline">
                  <Link href="/work">See our work</Link>
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <Reveal delay={240} className="lg:h-full">
              <div className="flex h-full flex-col justify-end">
                <h2 className="eyebrow text-muted-foreground">Who we work with</h2>
                <ul className="mt-6 border-t border-border">
                  {audiences.map((a) => (
                    <li
                      key={a}
                      className="flex items-baseline gap-4 border-b border-border py-4"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 size-1.5 shrink-0 rounded-full bg-brand"
                      />
                      <span className="text-lg text-foreground">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
