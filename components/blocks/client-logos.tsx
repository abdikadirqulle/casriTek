import Image from "next/image"
import { Section, Container } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { confirmedClients } from "@/content/clients"

/**
 * Renders nothing until at least one organisation in content/clients.ts is
 * marked `relationship: "client"`. Flip an entry and the section appears —
 * no logo is shown on an unverified relationship.
 */
export function ClientLogos() {
  if (confirmedClients.length === 0) return null

  return (
    <Section tone="sunken" space="md" rule>
      <Container>
        <h2 className="eyebrow text-center text-muted-foreground">
          Organisations we have worked with
        </h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-14 gap-y-10">
          {confirmedClients.map((c, i) => (
            <Reveal as="li" key={c.name} delay={Math.min(i, 5) * 50}>
              <Image
                src={c.logo}
                alt={c.name}
                width={132}
                height={44}
                sizes="132px"
                className="h-11 w-auto opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
