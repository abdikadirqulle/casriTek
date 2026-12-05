import type { IconName } from "@/components/icon"

/**
 * CasriTek's own products.
 * Only what is known — no status, user or adoption claims.
 */
export const products: {
  name: string
  kind: string
  summary: string
  url?: string
  urlLabel?: string
  logo: string
  /** Optional link into the portfolio case study. */
  workSlug?: string
  features: { icon: IconName; name: string }[]
}[] = [
  {
    name: "E-Xisaabi",
    kind: "Digital finance & business management",
    summary:
      "E-Xisaabi is a digital platform designed to simplify financial and business management, bringing the day-to-day records of a business into one place.",
    url: "https://exisaabi.app",
    urlLabel: "exisaabi.app",
    logo: "/products/e-xisaabi/logo.png",
    features: [
      { icon: "sales", name: "Sales" },
      { icon: "expenses", name: "Expenses" },
      { icon: "inventory", name: "Inventory" },
      { icon: "debt", name: "Debt tracking" },
      { icon: "reporting", name: "Financial reporting" },
    ],
  },
  {
    name: "MaragCloud",
    kind: "Notary management system",
    summary:
      "MaragCloud digitises notary office operations — documents, clients, registrations, payments and a secure archive, in English and Somali.",
    logo: "/products/maragcloud/logo.png",
    workSlug: "maragcloud",
    features: [
      { icon: "publications", name: "Document preparation" },
      { icon: "mis", name: "Digital register" },
      { icon: "customer", name: "Client records" },
      { icon: "accountability", name: "Staff permissions" },
      { icon: "reliability", name: "Secure archive" },
    ],
  },
  {
    name: "Trackly",
    kind: "Personal performance mobile app",
    summary:
      "Trackly is an AI-powered personal performance app for habits, nutrition, workouts, recovery and coaching — planning and reviewing the day in one place.",
    logo: "/products/trackly/logo.png",
    workSlug: "trackly",
    features: [
      { icon: "mobile", name: "Habits & routines" },
      { icon: "healthcare", name: "Nutrition & workouts" },
      { icon: "reporting", name: "Performance reviews" },
      { icon: "innovation", name: "AI coaching" },
    ],
  },
]
