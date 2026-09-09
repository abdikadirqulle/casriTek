import type { Metadata } from "next"

import { Section, Container, Eyebrow } from "@/components/section"
import { Reveal } from "@/components/reveal"
import { Icon, type IconName } from "@/components/icon"
import { ContactForm } from "@/components/blocks/contact-form"
import { company } from "@/content/company"

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell us what you're building. Casritek works with government institutions, NGOs, development organisations and businesses.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a Project · Casritek",
    description:
      "Tell us what you are building. Casritek works with government institutions, NGOs, development organisations and businesses.",
    url: "/contact",
  },
}

const directContact: {
  icon: IconName
  label: string
  value: string
  href: string
  external?: boolean
}[] = [
  {
    icon: "email",
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: "phone",
    label: "Phone",
    value: company.phone,
    href: `tel:${company.phoneHref}`,
  },
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: "Message us",
    href: `https://wa.me/${company.whatsapp}`,
    external: true,
  },
]

const expectations = [
  "We read every enquiry ourselves — no sales queue.",
  "You get an honest view on whether we're the right fit.",
  "If it fits, a short call to understand the process.",
  "No commitment until scope is agreed in writing.",
]

export default function ContactPage() {
  return (
    <>
      <Section tone="paper" space="md" className="border-b border-border">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Start a project</Eyebrow>
                <h1 className="display mt-4 text-[2.5rem] sm:text-5xl lg:text-6xl">
                  Tell us what you&apos;re building.
                </h1>
                <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                  A broken process, a system that needs replacing, or a proposal
                  you need an independent view on. A sentence or two is enough.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 lg:grid-cols-1">
                  {directContact.map((c) => (
                    <li key={c.label} className="bg-surface">
                      <a
                        href={c.href}
                        target={c.external ? "_blank" : undefined}
                        rel={c.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-3 p-4 transition-colors hover:bg-foreground/[0.03]"
                      >
                        <Icon
                          name={c.icon}
                          className="size-4 shrink-0 text-brand-text"
                        />
                        <span className="min-w-0">
                          <span className="block text-2xs uppercase tracking-[0.14em] text-muted-foreground">
                            {c.label}
                          </span>
                          <span className="block truncate text-sm font-medium text-foreground transition-colors group-hover:text-brand-text">
                            {c.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" space="lg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal>
                <ContactForm />
              </Reveal>
            </div>

            <aside className="lg:col-span-5 lg:pl-8">
              <Reveal delay={80}>
                <div className="rounded-lg border border-border bg-surface-sunken p-6">
                  <h2 className="eyebrow text-muted-foreground">
                    What happens next
                  </h2>
                  <ol className="mt-4 space-y-3">
                    {expectations.map((e, i) => (
                      <li key={e} className="flex gap-4 text-[0.9375rem]">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-sm tabular-nums text-brand-text"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-muted-foreground">{e}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8">
                  <h2 className="eyebrow text-muted-foreground">
                    Office &amp; hours
                  </h2>
                  <ul className="mt-4 border-t border-border">
                    <ContactRow label="Office">
                      <span className="text-foreground">
                        {company.location.display}
                      </span>
                    </ContactRow>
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
