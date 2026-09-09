import { Reveal } from "@/components/reveal"
import { process } from "@/content/process"

export function ProcessTrack() {
  return (
    <ol className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
      {process.map((phase, i) => (
        <Reveal
          as="li"
          key={phase.step}
          delay={Math.min(i, 5) * 60}
          className="flex flex-col bg-background p-7 sm:p-8"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="display text-2xl text-foreground">{phase.name}</h3>
            <span className="text-sm tabular-nums text-brand" aria-hidden="true">
              {phase.step}
            </span>
          </div>
          <p className="mt-4 text-[0.9375rem] text-muted-foreground">
            {phase.body}
          </p>
        </Reveal>
      ))}
    </ol>
  )
}
