import Image from "next/image"
import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { partners } from "@/content/partners"

/**
 * Renders nothing until content/partners.ts has at least one entry, so an empty
 * partner list can never produce an empty section or an unsupported claim.
 */
export function Partners() {
  if (partners.length === 0) return null

  return (
    <Section tone="sunken" space="md" className="pt-0 sm:pt-0">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <Eyebrow>Partners</Eyebrow>
            <h2 className="mt-2 text-lg font-medium text-foreground">
              Partners we work with
            </h2>
          </div>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {partners.map((p, i) => (
              <Reveal as="li" key={p.name} delay={Math.min(i, 5) * 50}>
                <Image
                  src={p.logo}
                  alt={p.name}
                  width={120}
                  height={40}
                  sizes="120px"
                  className="h-9 w-auto opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
