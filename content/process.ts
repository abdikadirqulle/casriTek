import type { IconName } from "@/components/icon"

/**
 * Deliberately terse — this renders as a visual track, not prose.
 * One line per stage, plus the thing the client actually signs off.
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
    body: "We sit with your team and find out how the work really happens.",
    output: "Process map",
  },
  {
    step: "02",
    name: "Define",
    icon: "define",
    body: "We agree what gets built, and what done looks like.",
    output: "Specification",
  },
  {
    step: "03",
    name: "Design",
    icon: "design",
    body: "We design the screens around the things people do most.",
    output: "Reviewed prototype",
  },
  {
    step: "04",
    name: "Build",
    icon: "build",
    body: "We build in short stages you can open and click through.",
    output: "Working release",
  },
  {
    step: "05",
    name: "Deploy",
    icon: "deploy",
    body: "Data moved over, your team trained, and it goes live.",
    output: "Live system",
  },
  {
    step: "06",
    name: "Support",
    icon: "support",
    body: "Fixes, improvements and someone to call after launch.",
    output: "Handover pack",
  },
]
