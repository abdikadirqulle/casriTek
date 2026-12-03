import { Container } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { services } from "@/content/services"
import { work, workByGroup } from "@/content/work"

/**
 * Every figure is counted from the content files at build time. Nothing here is
 * typed in by hand, so it cannot drift from what the site actually shows.
 */
export function Numbers() {
  const figures = [
    { value: work.length, label: "Projects in the portfolio" },
    { value: workByGroup("websites").length, label: "Websites designed and built" },
    {
      value: workByGroup("products").length + workByGroup("systems").length,
      label: "Software products and systems",
    },
    { value: services.length, label: "Services, from design to training" },
  ]

  return (
    <section className="bg-brand text-brand-foreground">
      <Container>
        <h2 className="sr-only">Casritek in numbers</h2>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {figures.map((f, i) => (
            <Reveal
              key={f.label}
              delay={i * 60}
              className={
                "flex flex-col-reverse gap-3 border-brand-foreground/15 py-10 sm:py-12 " +
                (i % 2 === 1 ? "border-l pl-6 sm:pl-10 " : "pr-4 ") +
                (i >= 2 ? "border-t lg:border-t-0 " : "") +
                (i === 2 ? "lg:border-l lg:pl-10" : "")
              }
            >
              <dt className="max-w-[12rem] text-[0.9375rem] font-medium leading-snug">
                {f.label}
              </dt>
              <dd className="numeral text-[3.5rem] sm:text-7xl">
                {String(f.value).padStart(2, "0")}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
