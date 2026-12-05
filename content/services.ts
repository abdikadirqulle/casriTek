import type { IconName } from "@/components/icon"

export type Service = {
  slug: string
  title: string
  icon: IconName
  /** One line for scanning — used on the home page grid. */
  short: string
  /** What the service is and how we go about it. */
  description: string
  /** What the service covers. */
  includes: string[]
  /** Slugs of projects that evidence this service. */
  evidence?: string[]
}

/**
 * The six core services from the company profile, in its order.
 * Slugs are stable — /services#<slug> links and content/work.ts depend on them.
 */
export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Design & Development",
    icon: "website",
    short: "Modern, responsive websites that strengthen your brand.",
    description:
      "We create modern, responsive websites that strengthen brands, improve online visibility and connect organisations with their audiences. Thoughtful design, clear navigation and content your own team can manage.",
    includes: [
      "Corporate and institutional websites",
      "NGO websites",
      "Landing pages",
      "Website redesign",
      "Content management",
      "Search-friendly development",
    ],
    evidence: ["mojca-website", "harrdo", "noya-spa"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "mobile",
    short: "Mobile apps that bring your services closer to users.",
    description:
      "We develop intuitive mobile applications that bring products, services and everyday workflows closer to users. We focus on usability, performance and functionality across Android and iOS, according to what the project needs.",
    includes: [
      "Business applications",
      "Customer-facing apps",
      "Service delivery platforms",
      "Mobile data collection",
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    icon: "software",
    short: "Tailored software that simplifies how you operate.",
    description:
      "We build tailored software that helps businesses and organisations simplify their operations, automate routine tasks and make better use of information. Each solution is designed around the client's needs rather than a fixed template.",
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
    includes: [
      "ICT needs assessments",
      "Digital transformation planning",
      "Systems analysis",
      "Requirements development",
      "Technology selection",
      "Technical advisory",
    ],
  },
  {
    slug: "training-capacity-building",
    title: "Training & Capacity Building",
    icon: "training",
    short: "Practical skills so your team uses technology confidently.",
    description:
      "We give individuals and teams the practical skills they need to use technology with confidence. Training is tailored to the organisation and designed so that digital tools are still in use long after the session ends.",
    includes: [
      "Digital skills training",
      "Software and system training",
      "Administrator orientation",
      "User documentation",
      "Knowledge transfer",
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}
