import type { Metadata } from "next"
import { Hero } from "./_sections/hero"
import { AboutIntro } from "./_sections/about-intro"
import { ServicesOverview } from "./_sections/services-overview"
import { Numbers } from "./_sections/numbers"
import { SelectedWork } from "./_sections/selected-work"
import { HowWeWork } from "./_sections/how-we-work"
import { CTABand } from "@/components/blocks/cta-band"

export const metadata: Metadata = {
  title: { absolute: "Casritek — ICT Solutions, Software & Digital Agency" },
  description:
    "Casritek is a digital and software agency. Website design, custom software and business systems for companies, NGOs and government institutions.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ServicesOverview />
      <Numbers />
      <SelectedWork />
      <HowWeWork />
      <CTABand tone="sunken" />
    </>
  )
}
