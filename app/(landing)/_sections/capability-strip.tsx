import { Section, Container } from "@/components/section"
import { Reveal } from "@/components/reveal"

/**
 * Qualitative positioning statements only. No counts, no metrics — nothing here
 * asserts a number that cannot be evidenced.
 */
const points = [
  {
    title: "Public-sector delivery",
    body: "We have built and handed over operational systems for a ministry and a correctional facility — environments where records are legally significant and downtime is not an option.",
  },
  {
    title: "Analysis before code",
    body: "Every engagement begins by documenting the process as it is actually performed. Specifications are agreed with the people who do the work, not written around an org chart.",
  },
  {
    title: "Capability that stays",
    body: "We train client staff to operate and administer what we build, and document it well enough that the training holds after the contract ends.",
  },
]

export function CapabilityStrip() {
  return (
    <Section tone="surface" space="lg">
      <Container>
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8 lg:gap-14">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <div className="border-t-2 border-brand pt-6">
                <h2 className="text-lg font-medium text-foreground">{p.title}</h2>
                <p className="mt-3 text-[0.9375rem] text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
