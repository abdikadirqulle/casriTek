import { cn } from "@/lib/utils"

/**
 * The logo's hub-and-spokes, drawn large in outline as a ground texture for ink
 * surfaces. Purely decorative.
 */
export function NodeField({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={cn(
        "pointer-events-none absolute -z-10 text-foreground/[0.09]",
        className
      )}
    >
      <path d="M200 200 96 112M200 200 318 92M200 200 344 232M200 200 178 342M200 200 52 238" />
      <circle cx="200" cy="200" r="46" />
      <circle cx="96" cy="112" r="22" />
      <circle cx="318" cy="92" r="20" />
      <circle cx="344" cy="232" r="17" />
      <circle cx="178" cy="342" r="27" />
      <circle cx="52" cy="238" r="24" />
      <circle cx="200" cy="200" r="6" className="fill-brand stroke-none" />
    </svg>
  )
}
