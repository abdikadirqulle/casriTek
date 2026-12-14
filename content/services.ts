import type { IconName } from "@/components/icon"

export type Service = {
  slug: string
  title: string
  icon: IconName
  /** One line for scanning — used on the home page grid. */
  short: string
  /** What the service is and how we go about it. */
  description: string
  /** Longer positioning for the service detail page. */
  overview: string
  /** Who typically needs this service. */
  whoFor: string[]
  /** How we deliver this service in practice. */
  approach: string
  /** Concrete results or deliverables the client walks away with. */
  outcomes: string[]
  /** What the service covers. */
  includes: string[]
  /** Slugs of projects that evidence this service. */
  evidence?: string[]
}

/**
 * The six core services from the company profile, in its order.
 * Slugs are stable — /services/<slug> routes and content/work.ts depend on them.
 */
export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Design & Development",
    icon: "website",
    short: "Modern, responsive websites that strengthen your brand.",
    description:
      "We create modern, responsive websites that strengthen brands, improve online visibility and connect organisations with their audiences. Thoughtful design, clear navigation and content your own team can manage.",
    overview:
      "A website is often the first place partners, citizens or customers look. We design and build sites that present your organisation clearly, load quickly on the networks people actually use, and stay maintainable after launch — whether you need a public institutional portal, an NGO site or a business storefront.",
    whoFor: [
      "Government ministries and public institutions",
      "NGOs and development organisations",
      "Businesses and hotels that need a professional online presence",
      "Teams refreshing an outdated or hard-to-manage site",
    ],
    approach:
      "We start from your audience and the jobs the site must do — find information, enquire, book, or publish news. Structure and content come before decoration. Then we design, build and hand over a site your team can update, with search-friendly pages and a clear navigation model.",
    outcomes: [
      "A responsive site that works on phone and desktop",
      "Clear information architecture and navigation",
      "Content your team can edit without calling a developer for every change",
      "A foundation for visibility with partners, clients and the public",
    ],
    includes: [
      "Corporate and institutional websites",
      "NGO websites",
      "Landing pages",
      "Website redesign",
      "Content management",
      "Search-friendly development",
    ],
    evidence: ["mojca-website", "harrdo", "svkzh", "noya-spa"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "mobile",
    short: "Mobile apps that bring your services closer to users.",
    description:
      "We develop intuitive mobile applications that bring products, services and everyday workflows closer to users. We focus on usability, performance and functionality across Android and iOS, according to what the project needs.",
    overview:
      "When the work happens in the field, on the shop floor or in someone's pocket, a mobile app is often the right surface. We design and build applications that feel simple to use, stay reliable on limited connectivity where needed, and match the real workflow — not a desktop tool squeezed onto a small screen.",
    whoFor: [
      "Organisations serving customers or staff primarily on phones",
      "Teams collecting or reviewing data away from the office",
      "Businesses launching a product or marketplace for mobile users",
      "Institutions that need Android, iOS or both",
    ],
    approach:
      "We map the user journeys first — who opens the app, what they need to finish, and what happens offline. Design and engineering stay close together so screens, APIs and permissions stay coherent. We build for the platforms you need and leave documentation so your team can keep the product running.",
    outcomes: [
      "An app shaped around real tasks, not a feature checklist",
      "Usable interfaces for the people who will open it every day",
      "Delivery on Android, iOS or both, as the brief requires",
      "Handover that covers how the app is built and how to support it",
    ],
    includes: [
      "Business applications",
      "Customer-facing apps",
      "Service delivery platforms",
      "Mobile data collection",
    ],
    evidence: ["trackly"],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    icon: "software",
    short: "Tailored software that simplifies how you operate.",
    description:
      "We build tailored software that helps businesses and organisations simplify their operations, automate routine tasks and make better use of information. Each solution is designed around the client's needs rather than a fixed template.",
    overview:
      "Off-the-shelf tools often stop short of how your organisation actually works. We build custom systems — planning tools, registers, administrative platforms and industry-specific products — so records, workflows and reporting live in one place designed for your process.",
    whoFor: [
      "Institutions that need specialised management systems",
      "Businesses whose operations do not fit a generic package",
      "Teams drowning in spreadsheets and parallel documents",
      "Organisations ready to digitise a defined workflow end to end",
    ],
    approach:
      "Discovery comes first: the people, the rules and the exceptions. We turn that into a clear scope, then design screens and data models that match how work is done. We build in stages you can review, train the people who will run the system, and leave documentation so it stays usable after launch.",
    outcomes: [
      "Software fitted to your process instead of forcing a template",
      "Fewer manual steps between request, review and record",
      "Dashboards and reports drawn from the same source of truth",
      "A system your staff can operate with confidence",
    ],
    includes: [
      "Management systems",
      "Business automation",
      "Administrative platforms",
      "Dashboards",
      "Integrated reporting tools",
    ],
    evidence: ["maragcloud", "apams", "kismayo-prison"],
  },
  {
    slug: "publications-reports",
    title: "Publications & Reports Design",
    icon: "publications",
    short: "Annual reports and publications, written and designed.",
    description:
      "We help organisations communicate their achievements, activities and impact through clear, professionally produced publications. We cover the whole process: collecting information from your teams, organising source material, writing and editing, designing layouts, and preparing final files for print and digital use.",
    overview:
      "Institutional reports only work when the story, the numbers and the design pull in the same direction. We help ministries, NGOs and programmes turn source material into clear publications — from gathering and structuring content through writing, layout and print-ready files.",
    whoFor: [
      "Ministries and public institutions publishing performance reports",
      "NGOs and programmes that need annual or project reports",
      "Communications teams without in-house design capacity",
      "Organisations that want a reusable branded report template",
    ],
    approach:
      "We collect material from your teams, organise it into a structure readers can follow, and write or edit so the language stays clear. Design follows the hierarchy of the story — covers, charts and layouts prepared for both print and digital distribution.",
    outcomes: [
      "A coherent narrative from scattered source material",
      "Professional cover and interior layout ready for print and PDF",
      "Infographics and figures that make key points easy to scan",
      "Files and templates you can reuse for the next reporting cycle",
    ],
    includes: [
      "Annual and quarterly reports",
      "Project reports",
      "Institutional publications",
      "Policy briefs",
      "Newsletters",
      "Infographics",
      "Branded report templates",
    ],
    evidence: ["mojca-performance-2025"],
  },
  {
    slug: "ict-consultancy",
    title: "ICT Consultancy & Technical Advisory",
    icon: "consultancy",
    short: "Practical advice for informed technology decisions.",
    description:
      "We help clients make informed technology decisions and find opportunities to improve their digital capabilities. Our advice connects what the organisation is trying to achieve with appropriate, practical technology choices.",
    overview:
      "Technology choices are expensive to reverse. We advise organisations that need a clear view of their ICT needs, options and priorities — before buying, building or expanding — so decisions match the work on the ground rather than a vendor pitch.",
    whoFor: [
      "Leaders planning a digital transformation or systems upgrade",
      "Institutions choosing between build, buy or adapt",
      "Teams that need requirements written before a tender or build",
      "Organisations that want an independent technical second opinion",
    ],
    approach:
      "We listen to goals and constraints first, then look at current tools, skills and gaps. Assessments and recommendations stay practical: what to do now, what to defer, and what a workable solution looks like for your budget and capacity.",
    outcomes: [
      "A clear picture of needs, gaps and priorities",
      "Options compared in plain language — not vendor jargon",
      "Requirements and advice you can take into procurement or build",
      "A path that fits your people and operating reality",
    ],
    includes: [
      "ICT needs assessments",
      "Digital transformation planning",
      "Systems analysis",
      "Requirements development",
      "Technology selection",
      "Technical advisory",
    ],
    evidence: ["maragcloud", "apams"],
  },
  {
    slug: "training-capacity-building",
    title: "Training & Capacity Building",
    icon: "training",
    short: "Practical skills so your team uses technology confidently.",
    description:
      "We give individuals and teams the practical skills they need to use technology with confidence. Training is tailored to the organisation and designed so that digital tools are still in use long after the session ends.",
    overview:
      "Software only delivers value when people know how to use it. We train staff and administrators on the systems and tools they work with — sessions shaped around real tasks, with documentation so knowledge stays in the organisation after we leave.",
    whoFor: [
      "Teams adopting a new website, system or application",
      "Administrators who will own a platform day to day",
      "Organisations that want handover, not a black box",
      "Groups that need digital skills for everyday work",
    ],
    approach:
      "Training follows the tools and roles you actually have. We prepare materials around common tasks, run sessions with room for questions, and leave guides so new staff can be onboarded later without starting from zero.",
    outcomes: [
      "Staff who can complete core tasks without constant support",
      "Administrators oriented on how the system is run",
      "Written guides your team can keep and update",
      "Knowledge that stays after the training ends",
    ],
    includes: [
      "Digital skills training",
      "Software and system training",
      "Administrator orientation",
      "User documentation",
      "Knowledge transfer",
    ],
    evidence: ["kismayo-prison"],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
