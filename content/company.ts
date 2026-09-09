import type { IconName } from "@/components/icon"

/**
 * Single source of truth for verifiable company facts.
 * Nothing in this file may be invented. If a fact is unknown, leave it out —
 * the components are written to render gracefully when a field is absent.
 */

export const company = {
  name: "Casritek",
  legalName: "Casritek ICT Solutions & Consultancy",
  tagline: "ICT Solutions & Consultancy",
  positioning:
    "We design, build and support the information systems that public institutions and organisations run on.",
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
    body: "The simplest system that solves the real problem — not the most fashionable one.",
  },
  {
    name: "Integrity",
    icon: "integrity",
    body: "We say what a project will take up front, and again if the answer changes.",
  },
  {
    name: "Excellence",
    icon: "excellence",
    body: "Systems holding cases and records are held to a higher standard. We build them that way.",
  },
  {
    name: "Reliability",
    icon: "reliability",
    body: "It has to work on the network that is actually available, for the staff who are actually there.",
  },
  {
    name: "Accountability",
    icon: "accountability",
    body: "We stay responsible after handover — training, documentation, support.",
  },
] as const satisfies readonly {
  name: string
  icon: IconName
  body: string
}[]

export const audiences = [
  {
    icon: "government",
    title: "Government institutions",
    body: "Ministries and public bodies with records that carry legal weight.",
  },
  {
    icon: "ngo",
    title: "NGOs & development organisations",
    body: "Programme planning, reporting and accountability to funders.",
  },
  {
    icon: "education",
    title: "Educational institutions",
    body: "Student, staff and academic record management.",
  },
  {
    icon: "business",
    title: "Private businesses",
    body: "Accounting, inventory and day-to-day operations.",
  },
] as const satisfies readonly {
  icon: IconName
  title: string
  body: string
}[]

/** Short capability summary used on the About page. */
export const capabilities = [
  {
    icon: "software",
    title: "Digital systems",
    body: "Case management, records, planning and reporting built to the workflow.",
  },
  {
    icon: "consultancy",
    title: "ICT consultancy",
    body: "Independent assessment of a system, a proposal or a plan.",
  },
  {
    icon: "website",
    title: "Institutional websites",
    body: "Public-facing presence your own team can maintain.",
  },
  {
    icon: "training",
    title: "Training & support",
    body: "Staff trained to operate and administer what we build.",
  },
] as const satisfies readonly {
  icon: IconName
  title: string
  body: string
}[]
