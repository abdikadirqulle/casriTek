export type Service = {
  slug: string
  title: string
  /** The client-side problem this service answers. */
  problem: string
  /** What Casritek actually does about it. */
  approach: string
  /** Concrete deliverables. */
  deliverables: string[]
  /** Slugs of case studies that evidence this service. */
  evidence?: string[]
}

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom Software & Web Applications",
    problem:
      "Off-the-shelf products rarely match how an institution actually works. Teams end up bending their process around the software, or abandoning it for spreadsheets and paper.",
    approach:
      "We build the system around the real workflow — the forms staff already fill in, the approvals that already exist, the reports that are already required — and deliver it in stages so it can be used before it is finished.",
    deliverables: [
      "Web applications built for the workflow, not around it",
      "Role-based access reflecting the real chain of authority",
      "Reporting and exports in the formats already in use",
      "Deployment on-premise, on an intranet, or in the cloud",
      "Handover documentation and source code",
    ],
    evidence: ["apams", "kismayo-prison", "maragcloud"],
  },
  {
    slug: "management-information-systems",
    title: "Management Information Systems",
    problem:
      "Records exist, but they sit in ledgers, folders and individual spreadsheets. Nobody can answer a simple question about the whole organisation without a week of manual collation.",
    approach:
      "We consolidate records into one system with a single definition of each entity, then build the views and reports that turn day-to-day data entry into management information.",
    deliverables: [
      "Centralised record management with audit trails",
      "Dashboards and periodic reports for decision-makers",
      "Data migration from existing registers and spreadsheets",
      "User roles from data entry through to executive view",
    ],
    evidence: ["apams", "blue-plastic", "kismayo-prison"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    problem:
      "Digitising a paper process one-to-one usually reproduces its bottlenecks on a screen. The process itself has to be examined first.",
    approach:
      "We map the process as it is actually performed, identify what can be removed rather than automated, and sequence the change so staff are carried through it instead of surprised by it.",
    deliverables: [
      "Current-state process mapping",
      "Target operating model and phased roadmap",
      "System rollout aligned to the roadmap",
      "Change support and staff training at each stage",
    ],
  },
  {
    slug: "ict-consultancy",
    title: "ICT Consultancy",
    problem:
      "Technology decisions get made under procurement pressure, without an independent view of what is actually needed or what it will cost to run.",
    approach:
      "We provide an independent technical assessment — of a proposal, a vendor, an existing system, or a plan — written for the people who have to sign it off.",
    deliverables: [
      "Technical assessment and options appraisal",
      "Architecture and infrastructure review",
      "Procurement and tender documentation support",
      "Implementation oversight and quality assurance",
    ],
  },
  {
    slug: "systems-analysis",
    title: "Systems Analysis & Requirements Gathering",
    problem:
      "Most failed systems were specified before anyone spoke to the people who would use them. The requirement document described the org chart, not the work.",
    approach:
      "We sit with the staff who do the work, document the process as performed, and produce a specification precise enough to build from and plain enough for a non-technical sponsor to approve.",
    deliverables: [
      "Stakeholder interviews and workshops",
      "As-is and to-be process documentation",
      "Functional and non-functional requirements specification",
      "Wireframes and user-journey definition",
      "Acceptance criteria agreed before build begins",
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    problem:
      "An institution's website is often the first thing a citizen, donor or partner checks — and often the least maintained thing it owns.",
    approach:
      "We build fast, accessible, content-managed sites that internal staff can actually update, and that work on the connections and devices the audience really has.",
    deliverables: [
      "Institutional and corporate websites",
      "Content management the client's own team can run",
      "Accessibility and performance on low-bandwidth connections",
      "Search visibility and structured metadata",
      "Hosting setup, domain configuration and maintenance",
    ],
    evidence: ["mojca-website", "moifar-website"],
  },
  {
    slug: "training-capacity-building",
    title: "Training & Capacity Building",
    problem:
      "A system that only the vendor understands is a liability. When the contract ends, the capability leaves with it.",
    approach:
      "We train the client's staff to operate and administer what we build, and document it well enough that the training holds after we are gone.",
    deliverables: [
      "Role-based user training for operational staff",
      "Administrator and technical handover training",
      "Written user guides and system documentation",
      "Post-deployment support during the transition",
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
