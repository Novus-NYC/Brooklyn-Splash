import type { Metadata } from "next"
import AboutHero from "@/lib/components/about/about-hero"
import CrewSection from "@/lib/components/about/crew-section"
import RepliesSection from "@/lib/components/about/replies-section"
import StorySection from "@/lib/components/about/story-section"
import CtaBand from "@/lib/components/booking/cta-band"
import { site } from "@/lib/data/site"

export const metadata: Metadata = {
  title: "About",
  description: `${site.name} is a Black-owned, brushless hand car wash on ${site.address.street} in ${site.address.city}, open since ${site.opened.month} ${site.opened.year}. Meet John and the crew.`,
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StorySection />
      <CrewSection />
      <RepliesSection />
      <CtaBand
        title="Come say hi to the crew"
        text="Pull up to the lot any day of the week, or book ahead so we’re ready for you."
        secondary={{ label: "See prices", href: "/services" }}
      />
    </>
  )
}
