import { z } from "zod"

export const projectTypes = [
  "Website design & development",
  "Mobile app development",
  "Custom software development",
  "Publications & reports design",
  "ICT consultancy & technical advisory",
  "Training & capacity building",
  "Something else",
] as const

export const budgetBands = [
  "Not yet determined",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "Over $50,000",
] as const

export const timelines = [
  "Not yet determined",
  "As soon as possible",
  "Within 3 months",
  "3 – 6 months",
  "Later than 6 months",
] as const

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  // An untouched <select> submits "", which must validate as "not answered"
  // rather than as an invalid enum member.
  projectType: z.enum(projectTypes).or(z.literal("")).optional(),
  budget: z.enum(budgetBands).or(z.literal("")).optional(),
  timeline: z.enum(timelines).or(z.literal("")).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please give us at least a sentence or two")
    .max(5000, "Please keep this under 5000 characters"),
  /** Honeypot — must stay empty. Never shown to real users. */
  website: z.string().max(0).optional().or(z.literal("")),
})

export type ContactInput = z.infer<typeof contactSchema>
