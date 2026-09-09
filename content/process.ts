import type { IconName } from "@/components/icon"

/**
 * Kept deliberately terse — this renders as a visual track, not prose.
 * One line per stage, plus the artefact the client actually signs off.
 */
export const process: readonly {
  step: string
  name: string
  icon: IconName
  body: string
  output: string
}[] = [
  {
    step: "01",
    name: "Discover",
    icon: "discover",
    body: "We follow a real case end to end and find where the process breaks.",
    output: "Process map",
  },
  {
    step: "02",
    name: "Define",
    icon: "define",
    body: "Scope and acceptance criteria agreed before anything is built.",
    output: "Specification",
  },
  {
    step: "03",
    name: "Design",
    icon: "design",
    body: "Screens built around the tasks staff perform most often.",
    output: "Reviewed prototype",
  },
  {
    step: "04",
    name: "Build",
    icon: "build",
    body: "Short increments you can open and click through.",
    output: "Working release",
  },
  {
    step: "05",
    name: "Deploy",
    icon: "deploy",
    body: "Records migrated, staff trained, live on infrastructure you can run.",
    output: "Live system",
  },
  {
    step: "06",
    name: "Support",
    icon: "support",
    body: "Fixes, refinements and admin training after handover.",
    output: "Handover pack",
  },
]
