import Link from "next/link"
import { Container, Eyebrow } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { SystemPlate } from "@/components/system-plate"
import { BrowserFrame } from "@/components/browser-frame"
import { getCoverImage } from "@/lib/work-assets"
import { audiences } from "@/content/company"
import { featuredWork } from "@/content/work"

export async function Hero() {
  const lead = featuredWork[0]
  const cover = await getCoverImage(lead.slug)

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_55%_at_0%_0%,hsl(var(--brand)/0.08)_0%,transparent_58%)]"
      />

      <Container>
        <div className="grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>ICT Solutions, Software &amp; Digital Agency · Kismayo</Eyebrow>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="display mt-4 text-[2.5rem] sm:text-5xl lg:text-6xl">
                Websites, software and systems that just work.
              </h1>
            </Reveal>

            <Reveal delay={110}>
              <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                Casritek is a digital and software agency in Kismayo. We build
                websites that make organisations look the part, and custom
                software for the work going on behind them.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/contact">Start a Project</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/work">See our work</Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={210}>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5">
                {audiences.map((a) => (
                  <li
                    key={a.title}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <Icon name={a.icon} className="size-4 text-brand-text" />
                    {a.title}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Lead project, presented as the hero visual. */}
          <div className="lg:col-span-6 lg:pl-4">
            <Reveal delay={240}>
              <Link href={`/work/${lead.slug}`} className="group block">
                {cover ? (
                  <BrowserFrame
                    src={cover.src}
                    alt={`${lead.client} — ${lead.title}`}
                    width={cover.width}
                    height={cover.height}
                    priority
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="transition-shadow duration-300 group-hover:shadow-frame-lg"
                  />
                ) : (
                  <SystemPlate
                    variant={lead.plate}
                    seed={lead.slug}
                    className="aspect-[4/3] transition-colors duration-300 group-hover:border-ink-700 sm:aspect-[16/11]"
                  />
                )}
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                      {lead.client} · {lead.category}
                    </p>
                    <p className="mt-1 truncate font-medium text-foreground transition-colors group-hover:text-brand-text">
                      {lead.title}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-muted-foreground transition-colors group-hover:text-brand-text">
                    View →
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}
