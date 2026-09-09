import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/react"

import "./globals.css"
import { company } from "@/content/company"

const sans = localFont({
  src: "./fonts/WorkSansVF.ttf",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
})

const display = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-latin-ext.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["ui-serif", "Georgia", "Times New Roman", "serif"],
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://casritek.com"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Casritek — ICT Solutions, Software & Digital Agency",
    template: "%s · Casritek",
  },
  description:
    "Casritek is a digital and software agency in Kismayo, Somalia. We build websites, custom software and business systems for companies, NGOs and government institutions.",
  applicationName: company.name,
  keywords: [
    "web design Somalia",
    "website development Kismayo",
    "custom software development",
    "web application development",
    "ICT consultancy Somalia",
    "management information systems",
    "digital agency Somalia",
    "Kismayo",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en",
    url: siteUrl,
    siteName: company.name,
    title: "Casritek — ICT Solutions, Software & Digital Agency",
    description:
      "We design and build websites, software and systems that help organisations work better.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Casritek — ICT Solutions, Software & Digital Agency",
    description:
      "We design and build websites, software and systems that help organisations work better.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/casritek/logo.png", type: "image/png" }],
    apple: [{ url: "/casritek/logo.png" }],
  },
}

export const viewport: Viewport = {
  themeColor: "#0B0E11",
  colorScheme: "light",
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  legalName: company.legalName,
  url: siteUrl,
  logo: `${siteUrl}/casritek/logo.png`,
  description:
    "Digital and software agency building websites, custom software and business systems for companies, NGOs and government institutions.",
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: company.location.city,
    addressCountry: "SO",
  },
  sameAs: Object.values(company.social),
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Marks the document as JS-capable before first paint so scroll-reveal
          starts hidden. Without JS the class is never added and all content
          renders visible — the reveal can never hide content permanently.
        */}
        <Script id="js-flag" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js')`}
        </Script>
        <noscript>
          {/* Without JS the reveal never runs, so unset its hidden state. */}
          <style>{`.js [data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      {/* Extensions commonly inject attributes onto body before hydration. */}
      <body suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2.5 focus:text-background"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  )
}
