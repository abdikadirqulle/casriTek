import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { Icon } from "@/components/icon"
import { company, reasons } from "@/content/company"

export function WhyChoose() {
  return (
    <Section tone="paper" space="lg">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Why choose CasriTek</Eyebrow>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-[2.25rem]">
                What you get when you work with us.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                We adapt how we work to the goals, audience and operating
                environment of each client.
              </p>
              <p className="mt-8 border-l-[3px] border-brand pl-5 text-xl font-semibold leading-snug tracking-tight text-foreground">
                {company.motto}
              </p>
            </div>
          </Reveal>

          <ol className="lg:col-span-7">
            {reasons.map((r, i) => (
              <Reveal
                as="li"
                key={r.title}
                delay={i * 50}
                className="flex gap-5 border-b border-border py-6 first:border-t sm:gap-6"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-brand-text">
                  <Icon name={r.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-muted-foreground">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}
