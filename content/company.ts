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
    body: "We look for the simplest system that solves the real problem, not the most fashionable one. New technology earns its place by making the work easier for the people who use it.",
  },
  {
    name: "Integrity",
    body: "We say what a project will take before it starts, and we say it again if the answer changes. Institutions cannot plan around optimism.",
  },
  {
    name: "Excellence",
    body: "Systems that handle cases, records and people are held to a higher standard than marketing sites. We build them that way.",
  },
  {
    name: "Reliability",
    body: "Software for a registry or a facility has to work on an ordinary Tuesday, on the network that is actually available, in the hands of the staff who are actually there.",
  },
  {
    name: "Accountability",
    body: "We stay responsible for what we deliver after the handover — through training, documentation and support, not just a final invoice.",
  },
] as const

export const audiences = [
  "Government institutions",
  "NGOs and development organisations",
  "Educational institutions",
  "Private sector businesses",
] as const
