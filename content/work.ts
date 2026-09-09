/**
 * Portfolio source of truth — real Casritek projects only.
 *
 * REQUIRED: slug, title, client, group, summary.
 * EVERYTHING ELSE IS OPTIONAL, and every component that consumes an optional
 * field must render nothing at all when it is absent.
 *
 * Never populate a field with an estimate, an inference or a plausible-sounding
 * detail. If a fact is unknown, leave it undefined and list it under `needs`
 * so it surfaces in public/work/README.md as outstanding.
 *
 * Images are NOT listed here. They are discovered at build time from
 * public/work/<slug>/ by lib/work-assets.ts using fixed filenames — see
 * public/work/README.md. Dropping a correctly named file into the folder is
 * all that is required for it to appear.
 */

export type WorkGroup =
  | "institutional-systems"
  | "digital-products"
  | "websites"
  | "client-work"

export type CaseStudy = {
  slug: string
  title: string
  client: string
  group: WorkGroup
  /** One or two factual sentences. No metrics, no outcomes. */
  summary: string
  /** Short label, e.g. "Management Information System". */
  category?: string
  sector?: string
  year?: string
  website?: string
  /** Longer positioning paragraph. */
  description?: string
  challenge?: string
  solution?: string
  /** Functional areas the product covers. */
  capabilities?: string[]
  /** Service slugs from content/services.ts. */
  services?: string[]
  technology?: string[]
  outcome?: string
  /** Shown in Selected Work on the home page. */
  featured?: boolean
  /** Rank within the featured set (lower first). */
  featuredRank?: number
  /** Schematic used until a cover image is supplied. */
  plate?: "records" | "planning" | "custody" | "civic" | "product" | "ledger"
  /** Screens are not published for this engagement. */
  screensWithheld?: boolean
  /** Facts still outstanding — rendered into the upload guide, never into the UI. */
  needs?: string[]
}

export const work: CaseStudy[] = [
  // ── Institutional systems ────────────────────────────────────────────────
  {
    slug: "apams",
    title: "Annual Planning and Activities Management System",
    client: "APAMS",
    group: "institutional-systems",
    category: "Management Information System",
    plate: "planning",
    featured: true,
    featuredRank: 1,
    summary:
      "A digital management system supporting institutional annual planning and activity management.",
    description:
      "APAMS gives an institution one place to set its annual plan and manage the activities that deliver it — bringing structured planning, activity management and organisational visibility into a single operational workflow instead of parallel documents and spreadsheets.",
    capabilities: [
      "Structured annual planning",
      "Activity management",
      "Organisational visibility",
      "Operational workflows",
    ],
    services: [
      "systems-analysis",
      "custom-software",
      "management-information-systems",
    ],
    needs: [
      "Client / institution name, if it may be published",
      "Year delivered",
      "Technology stack",
      "Screenshots: dashboard, plan view, activity view, reporting",
      "Anything verifiable about who uses it today",
    ],
  },
  {
    slug: "kismayo-prison",
    title: "Prison Management System",
    client: "Central Prison Kismayo",
    group: "institutional-systems",
    category: "Custodial Information System",
    sector: "Government",
    plate: "custody",
    featured: true,
    featuredRank: 2,
    screensWithheld: true,
    summary:
      "A prison management system developed for the Central Prison in Kismayo.",
    description:
      "An institutional information-management solution built to improve how prisoner records are maintained and how the prison's administrative workflows are run — the kind of specialised system a public institution cannot buy off the shelf.",
    capabilities: [
      "Prisoner record management",
      "Prison administrative workflows",
    ],
    services: [
      "systems-analysis",
      "custom-software",
      "management-information-systems",
      "training-capacity-building",
    ],
    needs: [
      "Year delivered",
      "Technology stack",
      "Confirmation of whether any redacted screens may be published",
      "Anything verifiable about current operational use",
    ],
  },
  {
    slug: "ngo-registration-system",
    title: "NGO Registration System",
    client: "NGO Registration System",
    group: "institutional-systems",
    category: "Government Information System",
    sector: "Government",
    plate: "records",
    summary:
      "A digital system for managing NGO registration and the institutional workflows around it.",
    description:
      "Purpose-built government software rather than a general-purpose tool: a system shaped around a specific registration process and the administrative workflow that surrounds it.",
    services: [
      "systems-analysis",
      "custom-software",
      "management-information-systems",
    ],
    needs: [
      "Commissioning institution, if it may be published",
      "Year delivered",
      "Technology stack",
      "Which registration workflow stages the system actually covers",
      "Screenshots: dashboard, registration form, register/list view",
    ],
  },

  // ── Digital products ─────────────────────────────────────────────────────
  {
    slug: "maragcloud",
    title: "MaragCloud",
    client: "MaragCloud",
    group: "digital-products",
    category: "Notary Management System",
    plate: "records",
    featured: true,
    featuredRank: 3,
    summary:
      "A modern notary management system that digitises and organises notary office operations.",
    description:
      "MaragCloud translates the working practice of a notary office into software — documents, clients, registrations and archives held in one system, with the workflows and reporting the office actually runs on. It is a clear demonstration of taking a specialised industry's process and building precisely for it.",
    capabilities: [
      "Document management",
      "Client management",
      "Document and reference registration",
      "Digital records and archives",
      "Document workflows",
      "Reporting",
      "Notary office operations",
    ],
    services: [
      "systems-analysis",
      "custom-software",
      "management-information-systems",
    ],
    needs: [
      "Year delivered",
      "Technology stack",
      "Public URL, if there is one",
      "Screenshots: dashboard, document register, client record, a report",
    ],
  },
  {
    slug: "blue-plastic",
    title: "Blue Plastic",
    client: "Blue Plastic",
    group: "digital-products",
    category: "Business & Accounting Platform",
    plate: "ledger",
    summary:
      "A comprehensive business and accounting management platform covering the full commercial cycle.",
    description:
      "Built along the lines of a professional accounting system: accounting, sales, purchasing, inventory, banking and the general ledger held together with reporting across multiple business operations. A demonstration of Casritek working on genuinely complex business systems and accounting workflows.",
    capabilities: [
      "Accounting",
      "Sales",
      "Purchasing",
      "Inventory",
      "Banking",
      "General ledger",
      "Reporting",
      "Multi-company operations",
    ],
    services: [
      "systems-analysis",
      "custom-software",
      "management-information-systems",
    ],
    needs: [
      "Year delivered",
      "Technology stack",
      "Screenshots: dashboard, an invoice or sales screen, inventory, a financial report",
    ],
  },
  {
    slug: "trackly",
    title: "Trackly",
    client: "Trackly",
    group: "digital-products",
    category: "Personal Performance Application",
    plate: "product",
    featured: true,
    featuredRank: 4,
    summary:
      "A personal performance tracking application for planning, tracking and reviewing personal performance.",
    description:
      "Trackly helps people plan a day, hold to habits and routines, and review how they actually performed across the areas they care about. It is the clearest example in our portfolio of product design work: mobile interface design, dashboards, data visualisation and user-centred thinking.",
    capabilities: [
      "Personal trackers",
      "Goals",
      "Day planning",
      "Performance reports and reviews",
      "Habits and routines",
      "Progress tracking",
    ],
    services: ["custom-software"],
    needs: [
      "Year delivered",
      "Technology stack and platforms (iOS / Android / web)",
      "App store or public URL, if there is one",
      "Screenshots: mobile home, a tracker, day plan, a report or dashboard",
    ],
  },
  {
    slug: "fixsnap",
    title: "FIXSNAP",
    client: "FIXSNAP",
    group: "digital-products",
    category: "Workforce Application",
    plate: "product",
    summary: "An application used by employees.",
    description:
      "An internal operational application built for use by staff rather than customers.",
    services: ["custom-software"],
    needs: [
      "What employees actually use FIXSNAP to do — this entry stays deliberately thin until that is confirmed",
      "Client / organisation, if it may be published",
      "Year delivered",
      "Technology stack and platform",
      "Screenshots: main screen and one core task",
    ],
  },

  // ── Government & institutional websites ──────────────────────────────────
  {
    slug: "mojca-website",
    title: "Official Website",
    client: "Ministry of Justice and Constitutional Affairs",
    group: "websites",
    category: "Institutional Website",
    sector: "Government",
    plate: "civic",
    featured: true,
    featuredRank: 5,
    summary:
      "Official website work for the Ministry of Justice and Constitutional Affairs.",
    description:
      "Institutional digital-presence work: a professional public-facing website giving citizens and partners access to ministry information and services.",
    services: ["website-development", "digital-transformation"],
    needs: [
      "Live URL",
      "Year delivered",
      "Technology stack / CMS",
      "Screenshots: home page, an interior content page, mobile view",
    ],
  },
  {
    slug: "moifar-website",
    title: "Official Website",
    client: "MOIFAR",
    group: "websites",
    category: "Institutional Website",
    sector: "Government",
    plate: "civic",
    summary: "Website developed for MOIFAR.",
    description:
      "Government and institutional website work delivered for MOIFAR.",
    services: ["website-development"],
    needs: [
      "How MOIFAR should be written out in full, if it may be published",
      "Live URL",
      "Year delivered",
      "Technology stack / CMS",
      "Screenshots: home page, an interior page",
    ],
  },

  // ── Additional client work ───────────────────────────────────────────────
  {
    slug: "agan-hotel",
    title: "Agan Hotel",
    client: "Agan Hotel",
    group: "client-work",
    plate: "product",
    summary: "A project delivered for Agan Hotel.",
    needs: [
      "What was actually delivered — website, booking experience, hospitality system, or something else. This entry stays uncategorised until confirmed.",
      "Live URL, if there is one",
      "Year delivered",
      "Screenshots: whichever screens best represent the delivered work",
    ],
  },
  {
    slug: "bbs-company",
    title: "BBS Company",
    client: "BBS Company",
    group: "client-work",
    plate: "product",
    summary: "A project delivered for BBS Company.",
    needs: [
      "What was actually delivered, and for which part of the business",
      "Live URL, if there is one",
      "Year delivered",
      "Screenshots: whichever screens best represent the delivered work",
    ],
  },
  {
    slug: "noya-spa",
    title: "Noya SPA",
    client: "Noya SPA",
    group: "client-work",
    plate: "product",
    summary: "A project delivered for Noya SPA.",
    needs: [
      "What Noya SPA actually is and what was delivered — nothing here is inferred from the name",
      "Live URL, if there is one",
      "Year delivered",
      "Screenshots: whichever screens best represent the delivered work",
    ],
  },
]

export const groupLabels: Record<WorkGroup, { title: string; lede: string }> = {
  "institutional-systems": {
    title: "Institutional systems",
    lede: "Systems built for public institutions, where records are administratively significant and the workflow is specific to the organisation.",
  },
  "digital-products": {
    title: "Digital products",
    lede: "Products built around a specialised industry workflow, from notary operations and accounting to personal performance.",
  },
  websites: {
    title: "Government & institutional websites",
    lede: "Public-facing digital presence for ministries and institutions.",
  },
  "client-work": {
    title: "Additional client work",
    lede: "Further projects delivered for commercial clients.",
  },
}

export const groupOrder: WorkGroup[] = [
  "institutional-systems",
  "digital-products",
  "websites",
  "client-work",
]

export const featuredWork = work
  .filter((w) => w.featured)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))

export function workByGroup(group: WorkGroup) {
  return work.filter((w) => w.group === group)
}

export function getCaseStudy(slug: string) {
  return work.find((w) => w.slug === slug)
}

export function workForService(serviceSlug: string) {
  return work.filter((w) => w.services?.includes(serviceSlug))
}

/** True when there is enough written material to justify a full case-study body. */
export function hasNarrative(w: CaseStudy) {
  return Boolean(
    w.description || w.challenge || w.solution || w.outcome || w.capabilities?.length
  )
}
