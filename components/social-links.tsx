import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { company } from "@/content/company"
import { cn } from "@/lib/utils"

const social = [
  { name: "LinkedIn", href: company.social.linkedin, Icon: Linkedin },
  { name: "Facebook", href: company.social.facebook, Icon: Facebook },
  { name: "X", href: company.social.twitter, Icon: Twitter },
  { name: "Instagram", href: company.social.instagram, Icon: Instagram },
]

export function SocialLinks({
  variant = "plain",
  className,
}: {
  variant?: "plain" | "tile"
  className?: string
}) {
  return (
    <ul className={cn("flex items-center", variant === "tile" ? "gap-2" : "gap-1", className)}>
      {social.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Casritek on ${name}`}
            className={cn(
              "flex items-center justify-center text-muted-foreground transition-colors hover:text-brand-text",
              variant === "tile"
                ? "size-10 rounded-lg border border-border hover:border-brand"
                : "size-8"
            )}
          >
            <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
