import type { IconName } from "@/components/icon"

/**
 * Single source of truth for verifiable company facts, taken from the company
 * profile (December 2026). Nothing here may be invented. If a fact is unknown,
 * leave it out — the components render gracefully when a field is absent.
 */

export const company = {
  name: "CasriTek",
  legalName: "CasriTek ICT Solutions & Consultancy",
  tagline: "ICT Solutions & Consultancy",
  motto: "Technology. Innovation. Impact.",
  founded: 2024,
  positioning:
    "A Somalia-based ICT solutions and consultancy company. We provide technology, design and advisory services to businesses, government institutions and NGOs.",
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

export const vision =
  "To become a leading ICT solutions company in Somalia, driving innovation and digital transformation across businesses, institutions and communities."

export const mission =
  "To deliver innovative, reliable and high-quality ICT solutions that help businesses and organisations grow, work more efficiently and succeed in the digital age."

export const values = [
  {
    name: "Innovation",
    icon: "innovation",
    body: "We embrace new ideas and technology to create practical solutions.",
  },
  {
    name: "Integrity",
    icon: "integrity",
    body: "We work honestly, responsibly and transparently.",
  },
  {
    name: "Excellence",
    icon: "excellence",
    body: "We strive for quality in every project and every deliverable.",
  },
  {
    name: "Customer focus",
    icon: "customer",
    body: "We listen to our clients and put their needs at the centre of our work.",
  },
  {
    name: "Reliability",
    icon: "reliability",
    body: "We value dependable solutions and clear commitments.",
  },
  {
    name: "Collaboration",
    icon: "collaboration",
    body: "We believe the best results come from working together.",
  },
] as const satisfies readonly {
  name: string
  icon: IconName
  body: string
}[]

/** Industries we serve. */
export const audiences = [
  {
    icon: "business",
    title: "Businesses & startups",
    short: "Platforms, apps and software that support growth.",
    body: "Digital platforms, mobile applications and custom software that support business growth, customer engagement and efficient operations.",
  },
  {
    icon: "government",
    title: "Government & public institutions",
    short: "Websites, systems and publications for administration.",
    body: "Digital services, institutional websites, management systems and professional publications that support effective administration and communication.",
  },
  {
    icon: "ngo",
    title: "NGOs & development organisations",
    short: "Websites, reports and tools for programme delivery.",
    body: "Websites, reporting and publication services, and digital tools that support programme delivery, documentation and public engagement.",
  },
  {
    icon: "education",
    title: "Education",
    short: "Platforms, training and software for institutions.",
    body: "Websites, digital platforms, training and software designed around the needs of educational institutions and learners.",
  },
  {
    icon: "healthcare",
    title: "Healthcare",
    short: "Digital tools and information platforms.",
    body: "Digital tools and information platforms that support healthcare organisations, operational coordination and service communication.",
  },
] as const satisfies readonly {
  icon: IconName
  title: string
  short: string
  body: string
}[]

/** Why choose CasriTek. */
export const reasons = [
  {
    icon: "tailored",
    title: "Solutions built around you",
    body: "We take time to understand your goals, then deliver something that fits your needs, budget and priorities.",
  },
  {
    icon: "design",
    title: "Technology meets creativity",
    body: "Development, design and consultancy under one roof, so what we build works well and looks professional.",
  },
  {
    icon: "location",
    title: "Local understanding",
    body: "Our roots in Somalia help us understand the needs and opportunities of local businesses and institutions.",
  },
  {
    icon: "excellence",
    title: "Quality and value",
    body: "Useful, well-designed deliverables that keep their value over time, without unnecessary complexity.",
  },
  {
    icon: "collaboration",
    title: "A collaborative experience",
    body: "Clear communication throughout, feedback welcomed, and outcomes you can use with confidence.",
  },
] as const satisfies readonly {
  icon: IconName
  title: string
  body: string
}[]
