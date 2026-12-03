import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Container, IconTile } from "@/components/section"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { NodeField } from "@/components/node-field"
import { BrowserFrame } from "@/components/browser-frame"
import { getCoverImage } from "@/lib/work-assets"
import { audiences } from "@/content/company"
import { featuredWork } from "@/content/work"

export async function Hero() {
  // Two real projects carry the hero: a public website and a system behind one.
  const front = featuredWork[0]
  const back = featuredWork.find((w) => w.group !== "websites") ?? featuredWork[1]
  const [frontCover, backCover] = await Promise.all([
    getCoverImage(front.slug),
    getCoverImage(back.slug),
  ])

  return (
    <>
      <section className="on-ink relative isolate overflow-hidden bg-background">
        <NodeField className="-right-48 -top-40 hidden size-[44rem] lg:block" />

        <Container>
          <div className="grid items-center gap-12 pb-28 pt-14 sm:pb-32 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-40 lg:pt-24">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow flex items-center gap-3 text-brand-text">
                  <span aria-hidden="true" className="flex items-center">
                    <span className="size-1.5 rounded-full bg-brand" />
                    <span className="h-px w-7 bg-brand" />
                  </span>
                  Digital &amp; software agency
                </p>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="display mt-6 text-[2.5rem] sm:text-5xl lg:text-[3.75rem]">
                  The website your customers see.{" "}
                  <span className="text-brand-text">
                    The software your team runs on.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={110}>
                <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                  Casritek designs and builds websites, custom software and
                  business systems for companies, NGOs, government offices and
                  schools. One team does the design and the engineering, and we
                  stay on after launch.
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
                    <Link href="/work">See our work</Link>
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Real work as the hero picture: site in front, system behind. */}
            <div className="lg:col-span-6 lg:pl-6">
              <Reveal delay={200} className="relative">
                {backCover ? (
                  <Link
                    href={`/work/${back.slug}`}
                    aria-label={`${back.title} — view project`}
                    className="block w-[86%] transition-transform duration-300 ease-out hover:-translate-y-1"
                  >
                    <BrowserFrame
                      src={backCover.src}
                      alt=""
                      width={backCover.width}
                      height={backCover.height}
                      sizes="(min-width: 1024px) 36vw, 86vw"
                      className="shadow-frame-lg"
                    />
                  </Link>
                ) : null}
                {frontCover ? (
                  <Link
                    href={`/work/${front.slug}`}
                    aria-label={`${front.title} — view project`}
                    className={
                      backCover
                        ? "relative z-10 -mt-[22%] ml-auto block w-[68%] transition-transform duration-300 ease-out hover:-translate-y-1"
                        : "block"
                    }
                  >
                    <div className="overflow-hidden rounded-lg border border-border-strong shadow-frame-lg">
                      <Image
                        src={frontCover.src}
                        alt={`${front.client} — ${front.title}`}
                        width={frontCover.width}
                        height={frontCover.height}
                        priority
                        sizes="(min-width: 1024px) 30vw, 68vw"
                        className="block h-auto w-full"
                      />
                    </div>
                  </Link>
                ) : null}
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Who we work with — rides up over the foot of the hero. */}
      <div className="relative z-10 -mt-16 sm:-mt-20">
        <Container>
          <Reveal>
            <ul className="card grid overflow-hidden shadow-frame sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map((a, i) => (
                <li
                  key={a.title}
                  className={
                    "flex gap-4 border-border p-5 sm:p-6 " +
                    (i > 0 ? "border-t sm:border-t-0 " : "") +
                    (i % 2 === 1 ? "sm:border-l " : "") +
                    (i >= 2 ? "sm:border-t lg:border-t-0 lg:border-l " : "")
                  }
                >
                  <IconTile>
                    <Icon name={a.icon} />
                  </IconTile>
                  <div>
                    <h2 className="font-semibold leading-snug text-foreground">
                      {a.title}
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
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
