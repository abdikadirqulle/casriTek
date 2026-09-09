import { Section, Container } from "@/components/section"
import { CapabilityList } from "@/components/blocks/capability-list"

/**
 * Qualitative positioning only — no counts or metrics, nothing here asserts a
 * number that cannot be evidenced.
 */
const points = [
  {
    icon: "website" as const,
    title: "Design and engineering",
    body: "The site that wins the attention, and the system that runs behind it. We do both.",
  },
  {
    icon: "analysis" as const,
    title: "Built around your work",
    body: "We start by understanding the job, then build software that fits it.",
  },
  {
    icon: "training" as const,
    title: "We stay after launch",
    body: "Training, support and a proper handover, so your team can run it.",
  },
]

export function CapabilityStrip() {
  return (
    <Section tone="surface" space="md">
      <Container>
        <CapabilityList items={points} columns={3} />
      </Container>
    </Section>
  )
}
