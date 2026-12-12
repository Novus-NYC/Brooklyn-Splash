import ClosingCta from "@/lib/components/booking/closing-cta"
import DifferenceSection from "@/lib/components/home/difference-section"
import Hero from "@/lib/components/home/hero"
import PricesSection from "@/lib/components/home/prices-section"
import ReviewsSection from "@/lib/components/home/reviews-section"
import SocialsSection from "@/lib/components/home/socials-section"
import WaysSection from "@/lib/components/home/ways-section"

export default function HomePage() {
  return (
    <>
      <Hero />
      <PricesSection />
      <WaysSection />
      <DifferenceSection />
      <ReviewsSection />
      <SocialsSection />
      <ClosingCta />
    </>
  )
}
