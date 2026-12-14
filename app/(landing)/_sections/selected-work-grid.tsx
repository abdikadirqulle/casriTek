"use client"

import { useState, type ReactNode } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * Shows two rows of the work grid, then a View more control for the rest.
 * Row capacity: 2 (mobile) / 4 (sm) / 6 (lg).
 */
export function SelectedWorkGrid({
  children,
  total,
}: {
  children: ReactNode
  total: number
}) {
  const [expanded, setExpanded] = useState(false)
  const canCollapse = total > 2

  return (
    <div>
      <ul
        className={cn(
          "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
          canCollapse &&
            !expanded &&
            "max-sm:[&>li:nth-child(n+3)]:hidden sm:max-lg:[&>li:nth-child(n+5)]:hidden lg:[&>li:nth-child(n+7)]:hidden"
        )}
      >
        {children}
      </ul>

      {canCollapse ? (
        <div className="mt-10 flex justify-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? "View less" : "View more"}
            {expanded ? (
              <ChevronUp aria-hidden="true" />
            ) : (
              <ChevronDown aria-hidden="true" />
            )}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
