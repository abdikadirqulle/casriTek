import { ShieldCheck } from "lucide-react"

/**
 * States the privacy position for internal institutional systems. This is a
 * deliberate security decision, not an absence of material — the wording must
 * never suggest that anything is missing.
 */
export function InternalSystemNote() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border bg-surface-sunken p-4 sm:items-center sm:p-5">
      <ShieldCheck
        className="mt-0.5 size-5 shrink-0 text-brand-text sm:mt-0"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Internal system.</span>{" "}
        Interface details are not publicly displayed. We can walk you through it
        directly, or share a demonstration environment, on request.
      </p>
    </div>
  )
}
