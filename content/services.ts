import type { IconName } from "@/components/icon"

export type Service = {
  slug: string
  title: string
  icon: IconName
  /** One line for scanning — used on the home page list and service headers. */
  short: string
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
    icon: "software",
    short:
      "Systems built around the real workflow, not around a product's assumptions.",
    problem:
      "Off-the-shelf products rarely match how an institution works. Teams bend their process around the software — or abandon it for spreadsheets.",
    approach:
      "We build around the forms staff already fill in and the approvals that already exist, delivered in stages so it can be used before it is finished.",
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
    icon: "mis",
    short:
      "One system of record, and the reports management actually needs.",
    problem:
      "Records exist, but sit in ledgers, folders and individual spreadsheets. Nobody can answer a question about the whole organisation without a week of collation.",
    approach:
      "We consolidate records under a single definition of each entity, then build the views that turn daily data entry into management information.",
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
    icon: "transformation",
    short:
      "Examine the process before automating it.",
    problem:
      "Digitising a paper process one-to-one reproduces its bottlenecks on a screen.",
    approach:
      "We map the process as performed, identify what can be removed rather than automated, and sequence the change so staff are carried through it.",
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
    icon: "consultancy",
    short:
      "An independent technical view, written for the people signing it off.",
    problem:
      "Technology decisions get made under procurement pressure, with no independent view of what is needed or what it costs to run.",
    approach:
      "We assess the proposal, the vendor, the existing system or the plan, and report in terms a non-technical sponsor can act on.",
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
    icon: "analysis",
    short:
      "Specifications precise enough to build from, plain enough to approve.",
    problem:
      "Most failed systems were specified before anyone spoke to the people who would use them.",
    approach:
      "We sit with the staff who do the work, document the process as performed, and agree acceptance criteria before build begins.",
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
    icon: "website",
    short:
      "Fast, accessible sites your own team can maintain.",
    problem:
      "An institution's website is often the first thing a citizen, donor or partner checks — and the least maintained thing it owns.",
    approach:
      "We build content-managed sites that work on the connections and devices the audience really has.",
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
    icon: "training",
    short:
      "The capability stays after the contract ends.",
    problem:
      "A system only the vendor understands is a liability.",
    approach:
      "We train client staff to operate and administer what we build, and document it well enough that the training holds.",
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
