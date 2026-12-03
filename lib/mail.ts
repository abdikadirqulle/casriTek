"use server"

import { Resend } from "resend"
import { contactSchema, type ContactInput } from "@/lib/contact-schema"

export type ContactResult =
  | { success: true }
  | { success: false; error: string; fieldErrors?: Record<string, string> }

/** Escapes user input before it is interpolated into the notification email. */
function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function row(label: string, value?: string) {
  if (!value) return ""
  return `<tr>
    <td style="padding:6px 16px 6px 0;color:#6b7280;font:14px system-ui;vertical-align:top;white-space:nowrap">${esc(label)}</td>
    <td style="padding:6px 0;color:#111827;font:14px system-ui">${esc(value)}</td>
  </tr>`
}

export async function sendContactEmail(
  input: ContactInput
): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input)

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

  // Honeypot filled — silently accept so the bot does not retry.
  if (data.website) return { success: true }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_INBOX ?? "info@casritek.com"
  const from = process.env.CONTACT_FROM ?? "CasriTek Website <onboarding@resend.dev>"

  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — email was not sent.")
    return {
      success: false,
      error:
        "Our contact form is temporarily unavailable. Please email info@casritek.com directly.",
    }
  }

  const html = `
    <div style="font:14px system-ui;color:#111827">
      <h1 style="font:600 18px system-ui;margin:0 0 4px">New project enquiry</h1>
      <p style="margin:0 0 20px;color:#6b7280">Submitted via casritek.com</p>
      <table style="border-collapse:collapse;margin-bottom:20px">
        ${row("Name", data.name)}
        ${row("Email", data.email)}
        ${row("Organisation", data.organisation || undefined)}
        ${row("Phone", data.phone || undefined)}
        ${row("Project type", data.projectType || undefined)}
        ${row("Budget", data.budget || undefined)}
        ${row("Timeline", data.timeline || undefined)}
      </table>
      <h2 style="font:600 14px system-ui;margin:0 0 8px;color:#6b7280">Message</h2>
      <div style="white-space:pre-wrap;line-height:1.6">${esc(data.message)}</div>
    </div>
  `

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Project enquiry — ${data.name}${data.organisation ? ` (${data.organisation})` : ""}`,
      html,
    })

    if (error) {
      console.error("[contact] Resend rejected the message:", error)
      return {
        success: false,
        error:
          "We couldn't send your message. Please email info@casritek.com directly.",
      }
    }

    return { success: true }
  } catch (err) {
    console.error("[contact] Unexpected failure sending message:", err)
    return {
      success: false,
      error:
        "We couldn't send your message. Please email info@casritek.com directly.",
    }
  }
}
