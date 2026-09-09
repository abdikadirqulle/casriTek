import type { IconName } from "@/components/icon"

export type Service = {
  slug: string
  title: string
  icon: IconName
  /** One line for scanning — used on the home page grid and service headers. */
  short: string
  /** The situation a client usually arrives with. */
  problem: string
  /** What we do about it. */
  approach: string
  deliverables: string[]
  /** Slugs of projects that evidence this service. */
  evidence?: string[]
}

/**
 * Ordered by what Casritek leads with: design and build first, consultancy in
 * support of it. Slugs are stable — /services#<slug> links depend on them.
 */
export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Design & Development",
    icon: "website",
    short: "Modern, professional websites for businesses and organisations.",
    problem:
      "A website is usually the first thing a customer, partner or funder checks — and often the least looked-after thing an organisation owns.",
    approach:
      "We design and build sites that load fast, read well on a phone, and can be updated by your own team without calling us.",
    deliverables: [
      "Custom design, not a template",
      "Fast on mobile and on slow connections",
      "Content you can edit yourself",
      "Search visibility set up properly",
      "Domain, hosting and ongoing maintenance",
    ],
    evidence: ["blue-plastic", "agan-hotel", "mojca-website"],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    icon: "software",
    short: "Software built around how your business actually works.",
    problem:
      "Off-the-shelf products rarely fit. Teams end up bending their process to suit the software, or giving up and going back to spreadsheets.",
    approach:
      "We build around the way you already work — the forms you use, the approvals you need — and ship it in stages so you can use it before it's finished.",
    deliverables: [
      "Software shaped to your workflow",
      "Permissions that match who does what",
      "Reports and exports in the formats you already use",
      "Hosted wherever suits you — your servers or the cloud",
      "Documentation and source code",
    ],
    evidence: ["maragcloud", "apams", "fixsnap"],
  },
  {
    slug: "management-information-systems",
    title: "Web Applications & Systems",
    icon: "mis",
    short: "Internal platforms, management systems and digital tools.",
    problem:
      "Records live in separate files and spreadsheets. Nobody can answer a simple question about the whole organisation without a week of chasing.",
    approach:
      "We bring records into one place, with one definition of each thing, and build the screens and reports that turn daily data entry into something useful.",
    deliverables: [
      "One place for records, with a full history",
      "Dashboards and reports for managers",
      "Migration from your existing files and spreadsheets",
      "Roles from data entry up to executive view",
    ],
    evidence: ["ngo-registration-system", "apams", "kismayo-prison"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    icon: "transformation",
    short: "Fix the process first, then put it on a screen.",
    problem:
      "Copying a paper process straight into software usually just recreates its bottlenecks digitally.",
    approach:
      "We map how the work is really done, find what can be dropped rather than automated, and roll the change out in a way your team can keep up with.",
    deliverables: [
      "A clear picture of how things work today",
      "A practical plan for where to go next",
      "Rollout in stages, not all at once",
      "Training and support at every stage",
    ],
  },
  {
    slug: "ict-consultancy",
    title: "ICT Consultancy",
    icon: "consultancy",
    short: "An independent second opinion, in plain language.",
    problem:
      "Technology decisions get made under time pressure, with no independent view of what's actually needed or what it will cost to run.",
    approach:
      "We review the proposal, the vendor, the existing system or the plan, and write it up for the person who has to sign it off.",
    deliverables: [
      "Technical assessment and options",
      "Architecture and infrastructure review",
      "Help with tender and procurement documents",
      "Oversight while someone else builds",
    ],
  },
  {
    slug: "systems-analysis",
    title: "Systems Analysis",
    icon: "analysis",
    short: "Know exactly what you're building before anyone builds it.",
    problem:
      "Most failed projects were specified before anyone talked to the people who'd actually use the thing.",
    approach:
      "We sit with your team, write down how the work really happens, and agree what 'done' means before a line of code is written.",
    deliverables: [
      "Interviews and workshops with your team",
      "How it works now, and how it should work",
      "A specification you can build from",
      "Wireframes and user journeys",
      "Acceptance criteria agreed up front",
    ],
  },
  {
    slug: "training-capacity-building",
    title: "Training & Support",
    icon: "training",
    short: "Your team should be able to run it without us.",
    problem:
      "A system only the developer understands is a risk. When the contract ends, the knowledge leaves with it.",
    approach:
      "We train your staff to use and administer what we build, and write it down well enough that the training sticks.",
    deliverables: [
      "Training for the people using it day to day",
      "Admin and technical handover",
      "Written guides and documentation",
      "Support while everyone settles in",
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
