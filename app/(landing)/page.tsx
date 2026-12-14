import type { Metadata } from "next"
import { Hero } from "./_sections/hero"
import { AboutIntro } from "./_sections/about-intro"
import { ServicesOverview } from "./_sections/services-overview"
import { Numbers } from "./_sections/numbers"
import { SelectedWork } from "./_sections/selected-work"
import { Product } from "./_sections/product"
import { HostingTeaser } from "./_sections/hosting-teaser"
import { WhyChoose } from "./_sections/why-choose"
import { HowWeWork } from "./_sections/how-we-work"
import { CTABand } from "@/components/blocks/cta-band"

export const metadata: Metadata = {
  title: { absolute: "CasriTek — ICT Solutions & Consultancy" },
  description:
    "CasriTek is a Somalia-based ICT solutions and consultancy company. Websites, mobile apps, custom software, publications, consultancy and training for businesses, government institutions and NGOs.",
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
      <Product />
      <HostingTeaser />
      <WhyChoose />
      <HowWeWork />
      <CTABand tone="sunken" />
    </>
  )
}
