import type { IconName } from "@/components/icon"

/**
 * Domain registration and web hosting — announced, not yet available.
 * Launch is planned for 2027. No pricing, search or checkout until then.
 */
export const hosting = {
  launch: "2027",
  badge: "Coming soon — 2027",
  title: "Domain & Web Hosting Services",
  summary:
    "In 2027 CasriTek will add domain registration and web hosting to its services, so the organisations we work with can keep their website, its address and its hosting with one team.",
  offers: [
    {
      slug: "domains",
      icon: "website",
      title: "Domain Registration",
      short:
        "Secure your organisation's name online, registered and renewed by a team you can reach.",
      body: "Your domain is your address on the web and the base of your email. We plan to register and look after it for you, alongside the website it points to.",
      planned: [
        "Register a new domain for your business or organisation",
        "Transfer an existing domain to CasriTek",
        "Renewal reminders, so your address never lapses",
        "DNS set up and managed alongside your website",
      ],
    },
    {
      slug: "hosting",
      icon: "infrastructure",
      title: "Web Hosting",
      short:
        "Hosting for business and organisation websites, set up and supported by CasriTek.",
      body: "A website is only as dependable as where it runs. We plan to host the sites we build — and sites built elsewhere — with setup, security and support handled for you.",
      planned: [
        "Hosting for business and organisation websites",
        "SSL certificates, so every site loads over HTTPS",
        "Regular backups",
        "Monitoring and support from the team that knows your site",
      ],
    },
  ] satisfies {
    slug: string
    icon: IconName
    title: string
    short: string
    body: string
    planned: string[]
  }[],
  benefits: [
    {
      icon: "collaboration",
      title: "One team, end to end",
      body: "The people who design and build your website also look after its domain and hosting.",
    },
    {
      icon: "support",
      title: "Local, human support",
      body: "A Somalia-based team you can reach by phone, email or WhatsApp during working hours.",
    },
    {
      icon: "government",
      title: "Built for organisations",
      body: "Suited to businesses, NGOs and government institutions that need a dependable web presence.",
    },
    {
      icon: "reliability",
      title: "Fewer moving parts",
      body: "One contact for the site, its address and its server, instead of three separate providers.",
    },
  ] satisfies { icon: IconName; title: string; body: string }[],
}
