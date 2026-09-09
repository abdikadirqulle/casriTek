import { Icon } from "@/components/icon"
import { Reveal } from "@/components/reveal"
import { process } from "@/content/process"

/**
 * The delivery sequence as a connected track: a hairline rail with a node per
 * stage, so the shape of the process reads before any of the copy does.
 */
export function ProcessTrack() {
  return (
    <div className="mt-10 sm:mt-12">
      <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-4">
        {process.map((phase, i) => (
          <Reveal
            as="li"
            key={phase.step}
            delay={Math.min(i, 5) * 60}
            className="relative"
          >
            {/* Connector rail — desktop only, stops at the last node. */}
            {i < process.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute left-0 top-[13px] hidden h-px w-full bg-border lg:block"
              />
            ) : null}

            <span
              aria-hidden="true"
              className="relative z-10 flex size-[26px] items-center justify-center rounded-full border border-border bg-background text-2xs font-medium tabular-nums text-brand-text"
            >
              {phase.step}
            </span>

            <div className="mt-4 flex items-center gap-2">
              <Icon name={phase.icon} className="size-4 text-muted-foreground" />
              <h3 className="font-medium leading-none text-foreground">
                {phase.name}
              </h3>
            </div>

            <p className="mt-2.5 text-sm text-muted-foreground">{phase.body}</p>

            <p className="mt-3 inline-flex items-center gap-1.5 text-2xs uppercase tracking-wider text-muted-foreground">
              <span aria-hidden="true" className="size-1 rounded-full bg-brand" />
              {phase.output}
            </p>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
