import type { Metadata } from "next"
import CtaBand from "@/lib/components/booking/cta-band"
import ReviewWall from "@/lib/components/reviews/review-wall"
import ReviewsHero from "@/lib/components/reviews/reviews-hero"
import { ArrowIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"
import { reviews, type Review } from "@/lib/data/reviews"
import { site } from "@/lib/data/site"

export const metadata: Metadata = {
  title: "Reviews",
  description: `Rated ${site.rating.score} on ${site.rating.source} from ${site.rating.reviewCount} reviews. Read what customers say about ${site.name}, with their photos and video from the lot.`,
  alternates: { canonical: "/reviews" },
}

// One photo or video review, then two text reviews, so every column of the wall gets a mix
const withMedia = reviews.filter((review) => review.photos || review.video)
const textOnly = reviews.filter((review) => !review.photos && !review.video)
const orderedReviews: Review[] = []
while (withMedia.length || textOnly.length) {
  orderedReviews.push(...withMedia.splice(0, 1), ...textOnly.splice(0, 2))
}

export default function ReviewsPage() {
  return (
    <>
      <ReviewsHero />

      <section aria-labelledby="wall-title" className="band pt-6 md:pt-10">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 id="wall-title">What customers wrote</h2>
            <a
              href={site.maps.place}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 font-bold text-navy underline underline-offset-4 hover:text-brand-blue"
            >
              See all {site.rating.reviewCount} on {site.rating.source} <ArrowIcon />
            </a>
          </Reveal>
          <div className="mt-10">
            <ReviewWall reviews={orderedReviews} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Your car could be next"
        text="Pull up to the lot or book ahead. After your wash, we’d love to hear how it went on Google."
        secondary={{ label: "See prices", href: "/services" }}
      />
    </>
  )
}
