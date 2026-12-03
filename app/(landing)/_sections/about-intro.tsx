import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Section, Container, Eyebrow } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { BrowserFrame } from "@/components/browser-frame"
import { getCoverImage } from "@/lib/work-assets"
import { getCaseStudy, work } from "@/content/work"

const points = [
  "Design and engineering in one team",
  "Built around how you already work",
  "Fast on phones and slow connections",
  "Training and handover included",
]

export async function AboutIntro() {
  const shown = getCaseStudy("ngo-registration-system")
  const cover = shown ? await getCoverImage(shown.slug) : null

  return (
    <Section tone="paper" space="lg">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {cover && shown ? (
            <Reveal className="relative pb-8 pr-6 sm:pr-10 lg:col-span-6">
              <BrowserFrame
                src={cover.src}
                alt={`${shown.client} — ${shown.title}`}
                width={cover.width}
                height={cover.height}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute bottom-0 right-0 rounded-xl bg-brand px-6 py-5 text-brand-foreground shadow-frame-lg">
                <p className="numeral text-[3.25rem]">{work.length}</p>
                <p className="mt-2 text-sm font-semibold">
                  projects in
                  <br />
                  the portfolio
                </p>
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={80} className={cover ? "lg:col-span-6" : "lg:col-span-8"}>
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
