import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDown } from "lucide-react"
import { Section, Container, Eyebrow } from "@/components/section"
import { PageBanner } from "@/components/page-banner"
import { Reveal } from "@/components/reveal"
import { CTABand } from "@/components/blocks/cta-band"
import { ProjectCard } from "@/components/blocks/work-card"
import { groupLabels, groupOrder, work, workByGroup } from "@/content/work"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Websites, software products and business systems built by CasriTek — for companies, NGOs and government institutions.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work · CasriTek",
    description:
      "Websites, software products and business systems built by CasriTek.",
    url: "/work",
  },
}

export default function WorkPage() {
  const groups = groupOrder.map((key) => ({
    key,
    ...groupLabels[key],
    items: workByGroup(key),
  }))

  return (
    <>
      <PageBanner
        crumbs={[{ name: "Work" }]}
        title={`${work.length} projects — websites, products, systems and publications.`}
        lede="Sites for businesses, NGOs and ministries, products we built from scratch, institutional systems, and report design."
        overlap
      />

      {/* Index of the three groups — counts are read from the content file. */}
      <div className="relative z-10 -mt-16 bg-transparent sm:-mt-20">
        <Container>
          <Reveal>
            <ul className="card grid overflow-hidden shadow-frame sm:grid-cols-2 lg:grid-cols-4">
              {groups.map((g, i) => (
                <li
                  key={g.key}
                  className={
                    i > 0
                      ? "border-t border-border sm:border-l sm:[&:nth-child(2)]:border-t-0 lg:border-t-0"
                      : ""
                  }
                >
                  <Link
                    href={`#${g.key}`}
                    className="group flex h-full items-center gap-5 p-6 transition-colors hover:bg-surface-sunken sm:p-7"
                  >
                    <span className="numeral text-[3.5rem] text-brand-text">
                      {String(g.items.length).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold leading-snug text-foreground">
                      {g.title}
                    </span>
                    <ArrowDown
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-y-1 group-hover:text-brand-text"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </div>

      {groups.map((g, gi) => (
        <Section
          key={g.key}
          id={g.key}
          tone={gi % 2 === 0 ? "paper" : "sunken"}
          space="lg"
        >
          <Container>
            <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <Eyebrow>
                  {String(gi + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
                </Eyebrow>
                <h2 className="display mt-4 text-3xl sm:text-4xl">{g.title}</h2>
              </div>
              <p className="max-w-md text-lg text-muted-foreground lg:text-right">
                {g.lede}
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((item, i) => (
                <Reveal as="li" key={item.slug} delay={(i % 3) * 70}>
                  <ProjectCard item={item} priority={gi === 0 && i < 3} />
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      ))}

      <CTABand
        tone="paper"
        title="Got a project in mind?"
        lede="A new website, a system that needs replacing, or something you're not sure how to scope yet. Tell us what you need."
      />
    </>
  )
}
