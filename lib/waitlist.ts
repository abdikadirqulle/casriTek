"use server"

import { Resend } from "resend"
import { waitlistSchema, type WaitlistInput } from "@/lib/waitlist-schema"

export type WaitlistResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string> }

const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, "") || ""

function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

/** Emails a waitlist sign-up to the same inbox as contact enquiries. */
export async function joinHostingWaitlist(
  input: WaitlistInput
): Promise<WaitlistResult> {
  const parsed = waitlistSchema.safeParse(input)

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message
      }
    }
    return {
      success: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    }
  }

  const data = parsed.data
  if (data.website) return { success: true }

  const apiKey = clean(process.env.RESEND_API_KEY)
  const to = clean(process.env.CONTACT_INBOX) || "wlaaldaadaa33@gmail.com"
  const from =
    clean(process.env.CONTACT_FROM) || "CasriTek <noreply@abdikadirqulle.com>"
  const fallback =
    "We couldn't add you to the list right now. Please email info@casritek.com and we'll add you ourselves."

  if (!apiKey) {
    console.error("[waitlist] RESEND_API_KEY is not set — sign-up was not sent.")
    return { success: false, error: fallback }
  }

  const rows = [
    ["Email", data.email],
    ["Interested in", data.interest],
    ["Name", data.name],
    ["Organisation", data.organisation],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#8b95a5">${k}</td><td style="padding:6px 0;color:#141a22">${esc(v!)}</td></tr>`
    )
    .join("")

  try {
    const { data: sent, error } = await new Resend(apiKey).emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `Hosting waitlist — ${data.email} (${data.interest})`,
      html: `<div style="font:15px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif">
  <p style="margin:0 0 12px;font-weight:600;color:#141a22">New Domain &amp; Hosting waitlist sign-up</p>
  <table cellpadding="0" cellspacing="0">${rows}</table>
  <p style="margin:16px 0 0;color:#8b95a5;font-size:13px">Via casritek.com/hosting — notify when the services launch in 2027.</p>
</div>`,
    })

    if (error) {
      console.error("[waitlist] Resend rejected the message:", { error, from, to })
      return { success: false, error: fallback }
    }

    console.info("[waitlist] Sign-up emailed", { id: sent?.id, to })
    return { success: true }
  } catch (err) {
    console.error("[waitlist] Unexpected failure:", err)
    return { success: false, error: fallback }
  }
}
