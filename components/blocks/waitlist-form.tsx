"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { joinHostingWaitlist } from "@/lib/waitlist"
import {
  waitlistSchema,
  waitlistInterests,
  type WaitlistInput,
} from "@/lib/waitlist-schema"

const fieldBase =
  "w-full rounded-lg border border-border-strong bg-surface px-3.5 py-3 text-[0.9375rem] text-foreground placeholder:text-ink-400 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"

export function WaitlistForm() {
  const [sent, setSent] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: { interest: "Both", website: "" },
  })

  const onSubmit = async (values: WaitlistInput) => {
    setFormError(null)
    const result = await joinHostingWaitlist(values)
    if (result.success) {
      reset()
      setSent(true)
      return
    }
    if (result.fieldErrors) {
      for (const [key, message] of Object.entries(result.fieldErrors)) {
        setError(key as keyof WaitlistInput, { type: "server", message })
      }
    }
    setFormError(result.error)
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start">
        <CheckCircle2 className="size-10 text-brand-text" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="display mt-5 text-2xl text-foreground">You&apos;re on the list.</h3>
        <p className="mt-3 text-muted-foreground">
          We&apos;ll email you when domain registration and web hosting launch
          in 2027. Nothing else.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Add another email
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="wl-email" className="block text-sm font-medium text-foreground">
          Email
          <span className="ml-1 text-brand-text" aria-hidden="true">*</span>
        </label>
        <input
          id="wl-email"
          type="email"
          autoComplete="email"
          placeholder="you@organisation.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "wl-email-error" : undefined}
          className={cn(fieldBase, "mt-2", errors.email && "border-destructive")}
          {...register("email")}
        />
        {errors.email ? (
          <p id="wl-email-error" role="alert" className="mt-2 text-sm text-destructive">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="wl-name" className="block text-sm font-medium text-foreground">
            Name
            <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span>
          </label>
          <input id="wl-name" type="text" autoComplete="name" className={cn(fieldBase, "mt-2")} {...register("name")} />
        </div>
        <div>
          <label htmlFor="wl-org" className="block text-sm font-medium text-foreground">
            Organisation
            <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span>
          </label>
          <input id="wl-org" type="text" autoComplete="organization" className={cn(fieldBase, "mt-2")} {...register("organisation")} />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-foreground">Interested in</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {waitlistInterests.map((option) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border-strong bg-surface px-3.5 py-3 text-[0.9375rem] text-foreground transition-colors has-[:checked]:border-brand has-[:checked]:bg-brand/[0.08]"
            >
              <input type="radio" value={option} className="size-4 accent-[hsl(var(--brand))]" {...register("interest")} />
              {option}
            </label>
          ))}
        </div>
        {errors.interest ? (
          <p role="alert" className="mt-2 text-sm text-destructive">{errors.interest.message}</p>
        ) : null}
      </fieldset>

      {/* Honeypot — hidden from users, visible to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="wl-website">Leave this field empty</label>
        <input id="wl-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {formError ? (
        <p role="alert" className="text-sm text-destructive">{formError}</p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Joining…" : "Notify me at launch"}
        </Button>
        <p className="text-sm text-muted-foreground">
          One email when we launch. No marketing list.
        </p>
      </div>
    </form>
  )
}
