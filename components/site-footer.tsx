import Link from "next/link"
import Image from "next/image"
import { ArrowUp, Clock, Mail, MessageCircle, Phone } from "lucide-react"
import { Container } from "@/components/section"
import { SocialLinks } from "@/components/social-links"
import { company } from "@/content/company"
import { services } from "@/content/services"

const pages = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "How we work", href: "/about#how-we-work" },
  { name: "Start a Project", href: "/contact" },
]

const linkClass =
  "text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"

export function SiteFooter() {
  return (
    <footer className="on-ink bg-surface-sunken">
      <Container>
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/casritek/logo.png"
                alt=""
                width={32}
                height={32}
                className="size-8"
              />
              <span className="text-[1.3rem] font-semibold tracking-tight text-foreground">
                CasriTek
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.9375rem] text-muted-foreground">
              A Somalia-based ICT solutions and consultancy company, providing
              technology, design and advisory services to businesses, government
              institutions and NGOs.
            </p>
            <p className="mt-4 text-sm font-semibold text-foreground">
              {company.motto}
            </p>
            <SocialLinks variant="tile" className="mt-6" />
          </div>

          <nav aria-label="Pages" className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-brand-text">Pages</h2>
            <ul className="mt-5 space-y-3">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={linkClass}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-brand-text">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/hosting" className={linkClass}>
                  Domain &amp; Hosting{" "}
                  <span className="ml-1 rounded-full bg-brand/[0.15] px-2 py-0.5 text-xs font-semibold text-brand-text">
                    2027
                  </span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-brand-text">Contact</h2>
            <address className="mt-5 space-y-3 not-italic">
              <FooterContact href={`mailto:${company.email}`} icon={Mail}>
                {company.email}
              </FooterContact>
              <FooterContact href={`tel:${company.phoneHref}`} icon={Phone}>
                {company.phone}
              </FooterContact>
              <FooterContact
                href={`https://wa.me/${company.whatsapp}`}
                icon={MessageCircle}
                external
              >
                Message us on WhatsApp
              </FooterContact>
              <p className="flex items-start gap-3 text-[0.9375rem] text-muted-foreground">
                <Clock
                  className="mt-1 size-4 shrink-0 text-brand-text"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>
                  {company.hours[0].days}
                  <br />
                  {company.hours[0].time}
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start transition-colors hover:text-foreground sm:self-auto"
          >
            Back to top
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground transition-transform duration-200 group-hover:-translate-y-0.5">
              <ArrowUp className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  )
}

function FooterContact({
  href,
  icon: Icon,
  external = false,
  children,
}: {
  href: string
  icon: typeof Mail
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <p>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="flex items-center gap-3 text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
      >
        <Icon
          className="size-4 shrink-0 text-brand-text"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        {children}
      </a>
    </p>
  )
}
