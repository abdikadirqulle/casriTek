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

function detailCell(label: string, value?: string) {
  if (!value) return ""
  return `<td style="width:50%;padding:14px 16px;vertical-align:top;border-bottom:1px solid #e8ecf1">
    <p style="margin:0 0 4px;font:600 11px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;letter-spacing:0.08em;text-transform:uppercase;color:#8b95a5">${esc(label)}</p>
    <p style="margin:0;font:500 15px/1.45 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#141a22">${esc(value)}</p>
  </td>`
}

function detailRow(leftLabel: string, leftValue?: string, rightLabel?: string, rightValue?: string) {
  const left = detailCell(leftLabel, leftValue)
  const right = rightLabel ? detailCell(rightLabel, rightValue) : ""
  if (!left && !right) return ""
  // Keep layout balanced when one side is empty
  if (left && !right) {
    return `<tr>${left}<td style="width:50%;padding:14px 16px;border-bottom:1px solid #e8ecf1"></td></tr>`
  }
  if (!left && right) {
    return `<tr><td style="width:50%;padding:14px 16px;border-bottom:1px solid #e8ecf1"></td>${right}</tr>`
  }
  return `<tr>${left}${right}</tr>`
}

function buildEnquiryEmail(data: ContactInput) {
  const submittedAt = new Date().toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Mogadishu",
  })

  const replySubject = encodeURIComponent("Re: your CasriTek enquiry")
  const replyHref = `mailto:${encodeURIComponent(data.email)}?subject=${replySubject}`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>New project enquiry</title>
</head>
<body style="margin:0;padding:0;background:#eef1f5;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">
    New enquiry from ${esc(data.name)}${data.organisation ? ` · ${esc(data.organisation)}` : ""} — via casritek.com
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f5;padding:32px 16px">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;border-collapse:separate">

          <!-- Brand header -->
          <tr>
            <td style="background:#141a22;border-radius:16px 16px 0 0;padding:28px 32px 24px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0 0 6px;font:600 12px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;letter-spacing:0.14em;text-transform:uppercase;color:#FD8435">CasriTek</p>
                    <h1 style="margin:0;font:700 26px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#ffffff">New project enquiry</h1>
                    <p style="margin:10px 0 0;font:400 14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#9aa3b2">Submitted via casritek.com · ${esc(submittedAt)}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Accent rule -->
          <tr>
            <td style="height:4px;background:#FD8435;font-size:0;line-height:0">&nbsp;</td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="background:#ffffff;padding:28px 32px 8px">
              <p style="margin:0;font:400 15px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#4b5565">
                <strong style="color:#141a22">${esc(data.name)}</strong>${
                  data.organisation
                    ? ` from <strong style="color:#141a22">${esc(data.organisation)}</strong>`
                    : ""
                } sent a project enquiry. Details are below — reply directly to reach them.
              </p>
            </td>
          </tr>

          <!-- Contact card -->
          <tr>
            <td style="background:#ffffff;padding:20px 32px 8px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f8fa;border:1px solid #e8ecf1;border-radius:12px;overflow:hidden">
                ${detailRow("Name", data.name, "Email", data.email)}
                ${detailRow("Phone", data.phone, "Organisation", data.organisation || undefined)}
                ${detailRow(
                  "Project type",
                  data.projectType || undefined,
                  "Budget",
                  data.budget || undefined
                )}
                ${detailRow("Timeline", data.timeline || undefined)}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="background:#ffffff;padding:20px 32px 8px">
              <p style="margin:0 0 10px;font:600 11px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;letter-spacing:0.08em;text-transform:uppercase;color:#8b95a5">Message</p>
              <div style="background:#fffaf5;border:1px solid #ffe0c2;border-left:4px solid #FD8435;border-radius:10px;padding:18px 20px">
                <p style="margin:0;font:400 15px/1.7 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#141a22;white-space:pre-wrap">${esc(data.message)}</p>
              </div>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="background:#ffffff;padding:28px 32px 32px" align="left">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border-radius:10px;background:#FD8435">
                    <a href="${replyHref}" style="display:inline-block;padding:14px 22px;font:600 14px/1 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#141a22;text-decoration:none">
                      Reply to ${esc(data.name.split(" ")[0] || data.name)} →
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:14px 0 0;font:400 13px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#8b95a5">
                Or reply to this email — responses go straight to ${esc(data.email)}.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f7f8fa;border-radius:0 0 16px 16px;border-top:1px solid #e8ecf1;padding:20px 32px">
              <p style="margin:0;font:600 13px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#141a22">CasriTek</p>
              <p style="margin:4px 0 0;font:400 12px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#8b95a5">
                Technology. Innovation. Impact. · <a href="https://casritek.com" style="color:#c45e1a;text-decoration:none">casritek.com</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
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

  const apiKey = process.env.RESEND_API_KEY?.trim().replace(/^["']|["']$/g, "")
  const to = (
    process.env.CONTACT_INBOX?.trim() || "wlaaldaadaa33@gmail.com"
  ).replace(/^["']|["']$/g, "")
  const from = (
    process.env.CONTACT_FROM?.trim() ||
    "CasriTek <noreply@abdikadirqulle.com>"
  ).replace(/^["']|["']$/g, "")

  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set — email was not sent.")
    return {
      success: false,
      error:
        "Our contact form is temporarily unavailable. Please email info@casritek.com directly.",
    }
  }

  const html = buildEnquiryEmail(data)

  try {
    const resend = new Resend(apiKey)
    const { data: sent, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject: `Project enquiry — ${data.name}${data.organisation ? ` (${data.organisation})` : ""}`,
      html,
    })

    if (error) {
      console.error("[contact] Resend rejected the message:", {
        error,
        from,
        to,
      })
      return {
        success: false,
        error:
          "We couldn't send your message. Please email info@casritek.com directly.",
      }
    }

    console.info("[contact] Enquiry emailed", { id: sent?.id, to })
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
