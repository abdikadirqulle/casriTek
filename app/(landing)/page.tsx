import type { Metadata } from "next"
import { Hero } from "./_sections/hero"
import { CapabilityStrip } from "./_sections/capability-strip"
import { SelectedWork } from "./_sections/selected-work"
import { ServicesOverview } from "./_sections/services-overview"
import { HowWeWork } from "./_sections/how-we-work"
import { CTABand } from "@/components/blocks/cta-band"

export const metadata: Metadata = {
  title: { absolute: "Casritek — ICT Solutions & Consultancy" },
  description:
    "Casritek designs, builds and supports the information systems that government institutions, NGOs and organisations run on. Case management, MIS, digital transformation and ICT consultancy from Kismayo, Somalia.",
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
