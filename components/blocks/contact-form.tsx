"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { sendContactEmail } from "@/lib/mail"
import {
  contactSchema,
  projectTypes,
  budgetBands,
  timelines,
  type ContactInput,
} from "@/lib/contact-schema"

const fieldBase =
  "w-full rounded-md border border-border bg-surface px-3.5 py-3 text-[0.9375rem] text-foreground placeholder:text-ink-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle")
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: "" },
  })

  const onSubmit = async (values: ContactInput) => {
    setFormError(null)
    const result = await sendContactEmail(values)

    if (result.success) {
      reset()
      setStatus("sent")
      return
    }

    if (result.fieldErrors) {
      for (const [key, message] of Object.entries(result.fieldErrors)) {
        setError(key as keyof ContactInput, { type: "server", message })
      }
    }
    setFormError(result.error)
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-surface p-8 sm:p-10"
      >
        <h2 className="display text-3xl text-foreground">Message received.</h2>
        <p className="mt-4 text-muted-foreground">
          Thank you — we&apos;ve got your enquiry and will reply to the email
          address you gave us. If it&apos;s urgent, call{" "}
          <a
            href="tel:+252612037075"
            className="text-foreground underline underline-offset-4 hover:text-brand-text"
          >
            +252 61 2037075
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message} required>
          {(id, describedBy) => (
            <input
              id={id}
              type="text"
              autoComplete="name"
              aria-describedby={describedBy}
              aria-invalid={!!errors.name}
              className={cn(fieldBase, errors.name && "border-destructive")}
              {...register("name")}
            />
          )}
        </Field>

        <Field label="Email" error={errors.email?.message} required>
          {(id, describedBy) => (
            <input
              id={id}
              type="email"
              autoComplete="email"
              aria-describedby={describedBy}
              aria-invalid={!!errors.email}
              className={cn(fieldBase, errors.email && "border-destructive")}
              {...register("email")}
            />
          )}
        </Field>

        <Field label="Organisation" error={errors.organisation?.message}>
          {(id, describedBy) => (
            <input
              id={id}
              type="text"
              autoComplete="organization"
              aria-describedby={describedBy}
              className={fieldBase}
              {...register("organisation")}
            />
          )}
        </Field>

        <Field label="Phone" error={errors.phone?.message}>
          {(id, describedBy) => (
            <input
              id={id}
              type="tel"
              autoComplete="tel"
              aria-describedby={describedBy}
              className={fieldBase}
              {...register("phone")}
            />
          )}
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="What do you need?" error={errors.projectType?.message}>
          {(id, describedBy) => (
            <select
              id={id}
              aria-describedby={describedBy}
              defaultValue=""
              className={fieldBase}
              {...register("projectType")}
            >
              <option value="">Select…</option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Indicative budget" error={errors.budget?.message}>
          {(id, describedBy) => (
            <select
              id={id}
              aria-describedby={describedBy}
              defaultValue=""
              className={fieldBase}
              {...register("budget")}
            >
              <option value="">Select…</option>
              {budgetBands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Timeline" error={errors.timeline?.message}>
          {(id, describedBy) => (
            <select
              id={id}
              aria-describedby={describedBy}
              defaultValue=""
              className={fieldBase}
              {...register("timeline")}
            >
              <option value="">Select…</option>
              {timelines.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      <Field
        label="Tell us what you're building"
        hint="What the process looks like today, where it breaks, and what you need it to do."
        error={errors.message?.message}
        required
      >
        {(id, describedBy) => (
          <textarea
            id={id}
            rows={7}
            aria-describedby={describedBy}
            aria-invalid={!!errors.message}
            className={cn(
              fieldBase,
              "resize-y",
              errors.message && "border-destructive"
            )}
            {...register("message")}
          />
        )}
      </Field>

      {/* Honeypot — hidden from users, visible to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {formError ? (
        <p role="alert" className="text-sm text-destructive">
          {formError}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit" size="xl" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="text-sm text-muted-foreground">
          We reply to every enquiry, usually within one working day.
        </p>
      </div>
    </form>
  )
}

function Field({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: (id: string, describedBy: string | undefined) => React.ReactNode
}) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="ml-1 text-brand-text" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-2 text-xs font-normal text-muted-foreground">
            Optional
          </span>
        )}
      </label>
      {hint ? (
        <p id={hintId} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">{children(id, describedBy)}</div>
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
