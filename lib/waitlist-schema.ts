import { z } from "zod"

export const waitlistInterests = [
  "Domain registration",
  "Web hosting",
  "Both",
] as const

export const waitlistSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(200),
  name: z.string().trim().max(120).optional().or(z.literal("")),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  interest: z.enum(waitlistInterests, {
    errorMap: () => ({ message: "Please choose what you're interested in" }),
  }),
  /** Honeypot — must stay empty. Never shown to real users. */
  website: z.string().max(0).optional().or(z.literal("")),
})

export type WaitlistInput = z.infer<typeof waitlistSchema>
