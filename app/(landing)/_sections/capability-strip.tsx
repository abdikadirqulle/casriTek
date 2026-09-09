import { Section, Container } from "@/components/section"
import { CapabilityList } from "@/components/blocks/capability-list"

/**
 * Qualitative positioning only — no counts or metrics, nothing here asserts a
 * number that cannot be evidenced.
 */
const points = [
  {
    icon: "government" as const,
    title: "Public-sector delivery",
    body: "Operational systems built and handed over for a ministry and a correctional facility.",
  },
  {
    icon: "analysis" as const,
    title: "Analysis before code",
    body: "Every engagement starts by documenting the process as it is actually performed.",
  },
  {
    icon: "training" as const,
    title: "Capability that stays",
    body: "Client staff trained to operate and administer what we build.",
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
