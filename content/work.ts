/**
 * Portfolio source of truth — real Casritek projects only.
 *
 * IMAGERY: one image per project — public/work/<slug>/cover.png. That single
 * file serves the home page, /work and the case-study hero. Projects without
 * one render the generated schematic and still read as finished. Extra images
 * are supported but never required.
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

export type WorkGroup = "websites" | "products" | "systems"

export type CaseStudy = {
  slug: string
  title: string
  client: string
  /** Abbreviated client name for compact cards, where the full name would wrap. */
  clientShort?: string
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
  /** Position within its group on /work (lower first). */
  rank?: number
  /** Shown in Selected Work on the home page. */
  featured?: boolean
  /** Rank within the featured set (lower first). */
  featuredRank?: number
  /** Schematic used until a cover image is supplied. */
  plate?: "records" | "planning" | "custody" | "civic" | "product" | "ledger"
  /**
   * Marks an internal institutional system. The case study states plainly that
   * interface details are not publicly displayed — a deliberate security and
   * privacy position, not an absence of material. A login screen or another
   * non-sensitive screen makes a perfectly good cover for these.
   */
  internalSystem?: boolean
  /** Facts still outstanding — rendered into the upload guide, never into the UI. */
  needs?: string[]
}

export const work: CaseStudy[] = [
  // ── Institutional systems ────────────────────────────────────────────────
  {
    slug: "apams",
    rank: 1,
    featured: true,
    featuredRank: 5,
    title: "Annual Planning and Activities Management System",
    client: "APAMS",
    group: "systems",
    category: "Management Information System",
    plate: "planning",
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
      "A cover image: the annual plan view or main dashboard",
      "Anything verifiable about who uses it today",
      "Whether this should be marked an internal system like Kismayo Prison",
    ],
  },
  {
    slug: "kismayo-prison",
    rank: 3,
    title: "Prison Management System",
    client: "Central Prison Kismayo",
    group: "systems",
    category: "Custodial Information System",
    sector: "Government",
    plate: "custody",
    internalSystem: true,
    summary:
      "A prison management system developed for the Central Prison in Kismayo.",
    description:
      "An institutional information-management solution built to improve how prisoner records are maintained and how the facility's administrative workflows are run — operated under the Ministry of Justice and Constitutional Affairs, and the kind of specialised system a public institution cannot buy off the shelf.",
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
      "Anything verifiable about current operational use",
    ],
  },
  {
    slug: "ngo-registration-system",
    rank: 2,
    title: "NGO Registration Portal",
    client: "Ministry of Planning, Investment and International Cooperation — Jubaland",
    clientShort: "MoPIIC — Jubaland",
    group: "systems",
    category: "Government Portal",
    sector: "Government",
    plate: "records",
    summary:
      "The official portal for NGO registration, verification and compliance management under the Ministry of Planning, Investment and International Cooperation.",
    description:
      "Purpose-built government software rather than a general-purpose tool: the registration process, the ministry's review workflow and certification handled end to end in one place, for organisations that must be registered before they can operate.",
    capabilities: [
      "NGO registration",
      "Verification",
      "Compliance management",
      "Step-by-step dossier builder",
      "Ministry review workflow",
      "Digital certificate with QR code",
    ],
    services: [
      "systems-analysis",
      "custom-software",
      "management-information-systems",
    ],
    needs: [
      "Year delivered",
      "Technology stack",
      "Live URL, if the portal is public",
    ],
  },

  // ── Digital products ─────────────────────────────────────────────────────
  {
    slug: "maragcloud",
    rank: 1,
    featured: true,
    featuredRank: 6,
    title: "MaragCloud",
    client: "MaragCloud",
    group: "products",
    category: "Notary Management System",
    plate: "records",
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
      "A cover image: the dashboard or document register",
    ],
  },
  {
    slug: "blue-plastic",
    rank: 1,
    featured: true,
    featuredRank: 1,
    title: "Blue Plastic Center",
    client: "Blue Plastic Center",
    group: "websites",
    category: "Website & Business Platform",
    plate: "ledger",
    summary:
      "A website and business platform for a plastics supply and distribution company — a public storefront out front, and the accounting and stock system behind it.",
    description:
      "Customers see the products, grades and stock; staff sign in to the platform that runs the business. Accounting, sales, purchasing, inventory and banking sit behind one login, reported across the whole operation.",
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
      "website-development",
      "custom-software",
      "management-information-systems",
    ],
    needs: [
      "CONFIRM: I have described this as a website plus the staff platform behind it, based on the storefront cover and its Staff sign-in. Tell me if the balance is wrong.",
      "Year delivered",
      "Technology stack",
    ],
  },
  {
    slug: "trackly",
    rank: 2,
    title: "Trackly",
    client: "Trackly",
    group: "products",
    category: "Personal Performance Application",
    plate: "product",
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
      "A cover image: the best representative product screen",
    ],
  },
  {
    slug: "fixsnap",
    rank: 3,
    title: "FixSnap",
    client: "FixSnap",
    group: "products",
    category: "Marketplace Application",
    sector: "Home services",
    plate: "product",
    summary:
      "A home-services marketplace connecting customers in Kenya with verified plumbers, electricians and carpenters.",
    description:
      "Two apps around one marketplace: a customer app for finding and booking a verified tradesperson nearby, and a provider app for the tradespeople taking the work. Booking and payment are handled in-app.",
    capabilities: [
      "Verified provider directory",
      "In-app booking",
      "Customer and provider applications",
      "M-Pesa payment",
    ],
    services: ["custom-software"],
    needs: [
      "CONFIRM: the brief described FixSnap as an internal employee application, but the supplied cover is a public consumer marketplace. This entry now follows the screenshot — tell me if that is wrong.",
      "Year delivered",
      "Technology stack and platforms",
      "App store links, if they may be published",
    ],
  },

  // ── Government & institutional websites ──────────────────────────────────
  {
    slug: "mojca-website",
    rank: 5,
    title: "Official Website",
    client: "Ministry of Justice and Constitutional Affairs — Jubaland",
    clientShort: "MOJCA — Jubaland",
    group: "websites",
    category: "Institutional Website",
    sector: "Government",
    plate: "civic",
    summary:
      "Official website work for the Ministry of Justice and Constitutional Affairs.",
    description:
      "The ministry's public face: departments, news and media, and laws and publications, presented so citizens and partners can find what they need.",
    services: ["website-development", "digital-transformation"],
    needs: [
      "Live URL",
      "Year delivered",
      "Technology stack / CMS",
      "A cover image: the home page",
    ],
  },
  {
    slug: "moifar-website",
    rank: 6,
    title: "Official Website",
    client: "Ministry of Interior, Federal Affairs and Reconciliation — Jubaland",
    clientShort: "MOIFAR — Jubaland",
    group: "websites",
    category: "Institutional Website",
    sector: "Government",
    plate: "civic",
    summary:
      "The official website of the Ministry of Interior, Federal Affairs and Reconciliation, Jubaland State of Somalia.",
    description:
      "A public government portal covering the ministry's leadership, departments, programmes, news and publications — the reference point for citizens, partners and institutions across Jubaland.",
    services: ["website-development"],
    needs: [
      "Live URL",
      "Year delivered",
      "Technology stack / CMS",
      "A cover image: the home page",
    ],
  },

  // ── Additional client work ───────────────────────────────────────────────
  {
    slug: "agan-hotel",
    rank: 3,
    featured: true,
    featuredRank: 3,
    title: "Agan Place Hotel",
    client: "Agan Place Hotel",
    group: "websites",
    category: "Hospitality Website",
    sector: "Hospitality",
    plate: "product",
    summary:
      "A hotel website covering rooms, events and enquiries, with booking as the primary call to action.",
    services: ["website-development"],
    needs: ["Live URL, if there is one", "Year delivered"],
  },
  {
    slug: "bbs-company",
    rank: 2,
    featured: true,
    featuredRank: 2,
    title: "BBC Materials",
    client: "Brothers Business Commercial",
    group: "websites",
    category: "Business Website",
    sector: "Construction supply",
    plate: "product",
    summary:
      "A website for a Kismayo wholesale supplier of plumbing, building materials and construction supplies.",
    services: ["website-development"],
    needs: [
      "CONFIRM: the cover brands this as BBC Materials / Brothers Business Commercial, while the brief called it BBS Company. I have followed the screenshot — tell me which name to publish.",
      "Live URL, if there is one",
      "Year delivered",
    ],
  },
  {
    slug: "noya-spa",
    rank: 4,
    featured: true,
    featuredRank: 4,
    title: "Noya SPA",
    client: "Noya SPA",
    group: "websites",
    category: "Bilingual Booking Website",
    sector: "Beauty & wellness",
    plate: "product",
    summary:
      "A bilingual site for a Mogadishu beauty and wellness studio, built around appointment booking and WhatsApp enquiries.",
    services: ["website-development"],
    needs: ["Live URL, if there is one", "Year delivered"],
  },
]

export const groupLabels: Record<WorkGroup, { title: string; lede: string }> = {
  websites: {
    title: "Websites & Digital Experiences",
    lede: "Sites for businesses, hotels, suppliers and ministries — built to look good and load fast.",
  },
  products: {
    title: "Software & Digital Products",
    lede: "Products we've designed and built end to end, for a specific industry or a specific job.",
  },
  systems: {
    title: "Business & Institutional Systems",
    lede: "Planning, registration and record systems for organisations that need them to be right.",
  },
}

export const groupOrder: WorkGroup[] = ["websites", "products", "systems"]

export const featuredWork = work
  .filter((w) => w.featured)
  .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))

export function workByGroup(group: WorkGroup) {
  return work
    .filter((w) => w.group === group)
    .sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99))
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
