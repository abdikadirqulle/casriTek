import { Reveal } from "@/components/reveal"
import { process } from "@/content/process"

/**
 * The delivery sequence as six numbered cards. Each one names the stage and the
 * thing the client signs off at the end of it.
 */
export function ProcessTrack() {
  return (
    <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {process.map((phase, i) => (
        <Reveal
          as="li"
          key={phase.step}
          delay={(i % 3) * 70}
          className="card flex flex-col p-6 sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="numeral text-[3.25rem] text-brand-text">
              {phase.step}
            </span>
            <span className="rounded-md border border-border px-2.5 py-1 text-2xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
              {phase.output}
            </span>
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
            {phase.name}
          </h3>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground">
            {phase.body}
          </p>
        </Reveal>
      ))}
    </ol>
  )
}
