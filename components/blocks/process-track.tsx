import { Reveal } from "@/components/reveal"
import { process } from "@/content/process"

/**
 * Our approach as numbered cards, one per stage.
 */
export function ProcessTrack() {
  return (
    <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {process.map((phase, i) => (
        <Reveal
          as="li"
          key={phase.step}
          delay={i * 60}
          className="card flex flex-col p-6"
        >
          <span className="numeral text-[3.25rem] text-brand-text">
            {phase.step}
          </span>
          <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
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
