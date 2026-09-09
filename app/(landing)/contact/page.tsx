import type { Metadata } from "next"

import { Section, Container } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { ContactForm } from "@/components/blocks/contact-form"
import { company } from "@/content/company"

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell us what you're building. Casritek works with government institutions, NGOs, development organisations and businesses across ICT consultancy, custom software and management information systems.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a Project · Casritek",
    description:
      "Tell us what you are building. Casritek works with government institutions, NGOs, development organisations and businesses.",
    url: "/contact",
  },
}

const expectations = [
  "We read every enquiry ourselves — there is no sales queue.",
  "We reply with an honest view of whether we're the right people for it.",
  "If it's a fit, the next step is a short call to understand the process.",
  "No cost or commitment until scope is agreed in writing.",
]

export default function ContactPage() {
  return (
    <>
      <Section tone="paper" space="lg" className="border-b border-border">
        <Container>
          <Reveal>
            <p className="eyebrow text-brand">Start a project</p>
            <h1 className="display mt-6 max-w-3xl text-[2.75rem] sm:text-6xl lg:text-7xl">
              Tell us what you&apos;re building.
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              A process that isn&apos;t working, a system that needs replacing, a
              proposal you need an independent view on. A sentence or two is
              enough to start.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="paper" space="xl">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <ContactForm />
              </Reveal>
            </div>

            <aside className="lg:col-span-5 lg:pl-8">
              <Reveal delay={80}>
                <div className="rounded-lg border border-border bg-surface-sunken p-7 sm:p-8">
                  <h2 className="eyebrow text-muted-foreground">
                    What happens next
                  </h2>
                  <ol className="mt-6 space-y-4">
                    {expectations.map((e, i) => (
                      <li key={e} className="flex gap-4 text-[0.9375rem]">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-sm tabular-nums text-brand"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-muted-foreground">{e}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-10">
                  <h2 className="eyebrow text-muted-foreground">
                    Or reach us directly
                  </h2>
                  <ul className="mt-6 border-t border-border">
                    <ContactRow label="Email">
                      <a
                        href={`mailto:${company.email}`}
                        className="text-foreground transition-colors hover:text-brand"
                      >
                        {company.email}
                      </a>
                    </ContactRow>
                    <ContactRow label="Phone">
                      <a
                        href={`tel:${company.phoneHref}`}
                        className="text-foreground transition-colors hover:text-brand"
                      >
                        {company.phone}
                      </a>
                    </ContactRow>
                    <ContactRow label="WhatsApp">
                      <a
                        href={`https://wa.me/${company.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground transition-colors hover:text-brand"
                      >
                        Message us
                      </a>
                    </ContactRow>
                    <ContactRow label="Office">
                      <span className="text-foreground">
                        {company.location.display}
                      </span>
                    </ContactRow>
                  </ul>
                </div>

                <div className="mt-10">
                  <h2 className="eyebrow text-muted-foreground">Office hours</h2>
                  <ul className="mt-6 border-t border-border">
                    {company.hours.map((h) => (
                      <ContactRow key={h.days} label={h.days}>
                        <span className="text-foreground">{h.time}</span>
                      </ContactRow>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  )
}

function ContactRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <li className="flex items-baseline justify-between gap-6 border-b border-border py-3.5 text-[0.9375rem]">
      <span className="text-muted-foreground">{label}</span>
      {children}
    </li>
  )
}
