import Link from "next/link"
import Image from "next/image"
import { Container } from "@/components/section"
import { company } from "@/content/company"
import { services } from "@/content/services"
import { featuredWork } from "@/content/work"

const social = [
  { name: "LinkedIn", href: company.social.linkedin },
  { name: "Facebook", href: company.social.facebook },
  { name: "X", href: company.social.twitter },
  { name: "Instagram", href: company.social.instagram },
]

export function SiteFooter() {
  return (
    <footer className="on-ink border-t border-border bg-background">
      <Container>
        <div className="grid gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/casritek/logo.png"
                alt=""
                width={28}
                height={28}
                className="size-7"
              />
              <span className="text-[1.35rem] font-semibold tracking-tight text-foreground">
                Casritek
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              {company.positioning}
            </p>
            <address className="mt-5 space-y-1 text-sm not-italic text-muted-foreground">
              <p>{company.location.display}</p>
              <p>
                <a
                  href={`mailto:${company.email}`}
                  className="text-foreground transition-colors hover:text-brand-text"
                >
                  {company.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="text-foreground transition-colors hover:text-brand-text"
                >
                  {company.phone}
                </a>
              </p>
            </address>
          </div>

          <nav className="lg:col-span-8" aria-label="Footer">
            <div className="grid gap-10 sm:grid-cols-3">
              <div>
                <h2 className="eyebrow text-ink-400">Services</h2>
                <ul className="mt-4 space-y-2.5">
                  {services.slice(0, 5).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services#${s.slug}`}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/services"
                      className="text-sm text-foreground transition-colors hover:text-brand-text"
                    >
                      All services
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="eyebrow text-ink-400">Work</h2>
                <ul className="mt-4 space-y-2.5">
                  {featuredWork.slice(0, 4).map((w) => (
                    <li key={w.slug}>
                      <Link
                        href={`/work/${w.slug}`}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {w.title}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/work"
                      className="text-sm text-foreground transition-colors hover:text-brand-text"
                    >
                      All work
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="eyebrow text-ink-400">Company</h2>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <Link
                      href="/about"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about#how-we-work"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      How we work
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>

                <h2 className="eyebrow mt-8 text-ink-400">Follow</h2>
                <ul className="mt-4 space-y-2.5">
                  {social.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {s.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>{company.legalName}</p>
        </div>
      </Container>
    </footer>
  )
}
