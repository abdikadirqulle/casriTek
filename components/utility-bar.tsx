import { Clock, Mail, Phone } from "lucide-react"
import { SocialLinks } from "@/components/social-links"
import { company } from "@/content/company"

/** Thin contact strip above the header. Scrolls away; the header stays. */
export function UtilityBar() {
  const open = company.hours[0]
  return (
    <div className="on-ink hidden bg-background text-[0.8125rem] md:block">
      <div className="mx-auto flex h-10 w-full max-w-[80rem] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <ul className="flex items-center divide-x divide-border text-muted-foreground">
          <li className="pr-5">
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="size-3.5 text-brand-text" aria-hidden="true" />
              {company.email}
            </a>
          </li>
          <li className="px-5">
            <a
              href={`tel:${company.phoneHref}`}
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Phone className="size-3.5 text-brand-text" aria-hidden="true" />
              {company.phone}
            </a>
          </li>
          <li className="hidden items-center gap-2 pl-5 lg:flex">
            <Clock className="size-3.5 text-brand-text" aria-hidden="true" />
            {open.days}, {open.time}
          </li>
        </ul>
        <SocialLinks />
      </div>
    </div>
  )
}
