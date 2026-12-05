import type { Metadata } from "next"

import { Section, Container, SectionHeader, IconTile } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { Icon, type IconName } from "@/components/icon"
import { ContactForm } from "@/components/blocks/contact-form"
import { company } from "@/content/company"

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Tell us what you need. CasriTek builds websites, software and systems for businesses, NGOs and government institutions.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a Project · CasriTek",
    description:
      "Tell us what you need. CasriTek builds websites, software and systems for businesses, NGOs and government institutions.",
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
  {
    title: "We read it ourselves",
    body: "Every enquiry is read by the people who would do the work. There is no sales queue.",
  },
  {
    title: "You get a straight answer",
    body: "We tell you honestly whether we're the right fit for what you need.",
  },
  {
    title: "A short call",
    body: "If it fits, we talk through how things work today and what you want to change.",
  },
  {
    title: "Scope in writing",
    body: "Nothing is committed until the scope is agreed and written down.",
  },
]

export default function ContactPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ name: "Start a Project" }]}
        title="Tell us what you need."
        lede="A new website, software for your team, or something you're still figuring out. A sentence or two is enough to start."
      />

      <Section tone="sunken" space="lg">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="space-y-4 lg:col-span-4">
              {directContact.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noopener noreferrer" : undefined}
                  className="card card-lift group flex items-center gap-4 p-5"
                >
                  <IconTile>
                    <Icon name={c.icon} />
                  </IconTile>
                  <span className="min-w-0">
                    <span className="block font-semibold text-foreground">
                      {c.label}
                    </span>
                    <span className="block truncate text-[0.9375rem] text-muted-foreground transition-colors group-hover:text-brand-text">
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}

              <div className="card flex gap-4 p-5">
                <IconTile>
                  <Icon name="hours" />
                </IconTile>
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-foreground">Office hours</h2>
                  <dl className="mt-1 space-y-0.5 text-[0.9375rem] text-muted-foreground">
                    {company.hours.map((h) => (
                      <div
                        key={h.days}
                        className="flex flex-wrap justify-between gap-x-4"
                      >
                        <dt className="whitespace-nowrap">{h.days}</dt>
                        <dd className="whitespace-nowrap">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="card p-6 sm:p-8 lg:col-span-8 lg:p-10">
              <h2 className="display text-2xl sm:text-3xl">Send us an enquiry</h2>
              <p className="mt-2 text-muted-foreground">
                Your name, email, phone and a few lines about the project are
                required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="paper" space="lg">
        <Container>
          <SectionHeader
            align="center"
            eyebrow="What happens next"
            title="After you press send."
          />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {expectations.map((e, i) => (
              <Reveal
                as="li"
                key={e.title}
                delay={i * 60}
                className="border-t-[3px] border-brand pt-5"
              >
                <span className="numeral text-[2.75rem] text-brand-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
                  {e.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                  {e.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  )
}
