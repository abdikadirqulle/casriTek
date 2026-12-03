import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Poppins } from "next/font/google"
import Script from "next/script"
import { Analytics } from "@vercel/analytics/react"

import "./globals.css"
import { company } from "@/content/company"

const sans = Poppins({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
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
    default: "CasriTek — ICT Solutions & Consultancy",
    template: "%s · CasriTek",
  },
  description:
    "CasriTek is a Somalia-based ICT solutions and consultancy company. Websites, mobile apps, custom software, publications, consultancy and training for businesses, government institutions and NGOs.",
  applicationName: company.name,
  keywords: [
    "ICT solutions Somalia",
    "mobile app development",
    "annual report design",
    "website development",
    "custom software development",
    "web application development",
    "ICT consultancy",
    "management information systems",
    "technical advisory",
    "ICT training",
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
    title: "CasriTek — ICT Solutions & Consultancy",
    description:
      "Technology, design and advisory services for businesses, government institutions and NGOs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CasriTek — ICT Solutions & Consultancy",
    description:
      "Technology, design and advisory services for businesses, government institutions and NGOs.",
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
    "Somalia-based ICT solutions and consultancy company providing technology, design and advisory services to businesses, government institutions and NGOs.",
  foundingDate: String(company.founded),
  slogan: company.motto,
  email: company.email,
  telephone: company.phone,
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
