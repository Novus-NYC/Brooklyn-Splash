import type { Metadata } from "next"
import ClosingCta from "@/lib/components/booking/closing-cta"
import PriceBoard from "@/lib/components/pricing/price-board"
import AddOnsSection from "@/lib/components/services/add-ons-section"
import FaqSection from "@/lib/components/services/faq-section"
import MobileSection from "@/lib/components/services/mobile-section"
import ServicesHero from "@/lib/components/services/services-hero"
import Reveal from "@/lib/components/ui/reveal"
import Swoosh from "@/lib/components/ui/swoosh"
import { startingPrice } from "@/lib/data/packages"
import { site } from "@/lib/data/site"

export const metadata: Metadata = {
  title: "Services & prices",
  description: `Minor, Major and Ultimate Splash hand wash packages from $${startingPrice}, add-ons, steam detailing and mobile pressure washing at ${site.address.street}, ${site.address.city}.`,
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <section id="packages" aria-labelledby="packages-title" className="band pt-6 md:pt-10">
        <div className="wrap">
          <Reveal>
            <PriceBoard
              detail="full"
              heading={
                <div>
                  <h2 id="packages-title">
                    Wash <Swoosh>packages</Swoosh>
                  </h2>
                  <p className="lead mt-3">Pick a size to see its starting price. Every package is washed and dried by hand.</p>
                </div>
              }
            />
          </Reveal>
          <Reveal className="mt-10">
            <p className="max-w-[70ch] text-muted">
              A “+” means the price can go up for very dirty interiors, pet hair or larger vehicles. You’ll know the
              price before we start.
            </p>
          </Reveal>
        </div>
      </section>

      <AddOnsSection />
      <MobileSection />
      <FaqSection />
      <ClosingCta />
    </>
  )
}
