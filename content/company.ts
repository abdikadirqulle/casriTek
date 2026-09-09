import type { IconName } from "@/components/icon"

/**
 * Single source of truth for verifiable company facts.
 * Nothing here may be invented. If a fact is unknown, leave it out — the
 * components render gracefully when a field is absent.
 */

export const company = {
  name: "Casritek",
  legalName: "Casritek ICT Solutions & Consultancy",
  tagline: "ICT Solutions, Software & Digital Agency",
  positioning:
    "We design and build websites, software and systems that help organisations work better.",
  location: {
    city: "Kismayo",
    country: "Somalia",
    display: "Kismayo, Somalia",
  },
  email: "info@casritek.com",
  phone: "+252 61 2037075",
  phoneHref: "+252612037075",
  whatsapp: "252612037075",
  hours: [
    { days: "Saturday – Thursday", time: "9:00 AM – 6:00 PM" },
    { days: "Friday", time: "Closed" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/casritek",
    facebook: "https://www.facebook.com/casritek",
    twitter: "https://twitter.com/casritek",
    instagram: "https://www.instagram.com/casritek1",
  },
} as const

export const values = [
  {
    name: "Innovation",
    icon: "innovation",
    body: "We pick the simplest thing that solves the problem, not the trendiest.",
  },
  {
    name: "Integrity",
    icon: "integrity",
    body: "We tell you what a project will take up front, and again if that changes.",
  },
  {
    name: "Excellence",
    icon: "excellence",
    body: "Details matter — in how a site looks and in how a system holds up.",
  },
  {
    name: "Reliability",
    icon: "reliability",
    body: "It has to work on real networks, on real devices, for real people.",
  },
  {
    name: "Accountability",
    icon: "accountability",
    body: "We stay involved after launch. Training, support, and a proper handover.",
  },
] as const satisfies readonly {
  name: string
  icon: IconName
  body: string
}[]

export const audiences = [
  {
    icon: "business",
    title: "Businesses & SMEs",
    body: "Companies that need a website that sells, or software that saves time.",
  },
  {
    icon: "ngo",
    title: "NGOs & development organisations",
    body: "Planning, reporting and the tools programme teams work in every day.",
  },
  {
    icon: "government",
    title: "Government & public institutions",
    body: "Ministries and agencies with records and processes that have to be right.",
  },
  {
    icon: "education",
    title: "Educational institutions",
    body: "Schools and academies managing students, staff and results.",
  },
] as const satisfies readonly {
  icon: IconName
  title: string
  body: string
}[]

/** Short capability summary used on the About page. */
export const capabilities = [
  {
    icon: "website",
    title: "Websites",
    body: "Modern, fast sites that make an organisation look as good as it is.",
  },
  {
    icon: "software",
    title: "Custom software",
    body: "Built around how your team actually works, not the other way round.",
  },
  {
    icon: "mis",
    title: "Web apps & systems",
    body: "Internal platforms, management systems and the tools behind the scenes.",
  },
  {
    icon: "training",
    title: "Support & training",
    body: "We hand over properly, and stay reachable afterwards.",
  },
] as const satisfies readonly {
  icon: IconName
  title: string
  body: string
}[]
