import type { Metadata } from "next"
import { Hero } from "./_sections/hero"
import { CapabilityStrip } from "./_sections/capability-strip"
import { SelectedWork } from "./_sections/selected-work"
import { ServicesOverview } from "./_sections/services-overview"
import { HowWeWork } from "./_sections/how-we-work"
import { CTABand } from "@/components/blocks/cta-band"

export const metadata: Metadata = {
  title: { absolute: "Casritek — ICT Solutions, Software & Digital Agency" },
  description:
    "Casritek is a digital and software agency in Kismayo, Somalia. Website design, custom software and business systems for companies, NGOs and government institutions.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <SelectedWork />
      <ServicesOverview />
      <HowWeWork />
      <CTABand />
    </>
  )
}
