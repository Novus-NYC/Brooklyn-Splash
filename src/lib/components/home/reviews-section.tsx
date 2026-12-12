import Link from "next/link"
import { getReview, quoteFrom } from "@/lib/data/reviews"
import { site } from "@/lib/data/site"
import ReviewStories, { type ReviewStory } from "@/lib/components/reviews/review-stories"
import ReviewTicker, { type TickerQuote } from "@/lib/components/reviews/review-ticker"
import { ArrowIcon, Stars } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"

function story(name: string, car: string, quote: string, photo: number, thumb: number): ReviewStory {
  const review = quoteFrom(name, quote)
  const photos = review.photos ?? []
  return { name, source: `${review.source} review`, car, quote, photo: photos[photo], thumb: photos[thumb] }
}

const stories: ReviewStory[] = [
  story("Maeve K.", "Toyota sedan", "My car is old and was filthy, but he shampooed the interior and it looks brand new.", 0, 3),
  story("Liam L.", "Mazda SUV", "Make my car like brand new! Thank you! The best hand car wash shop in New York City!", 1, 0),
  story("Boruch N.", "Smart car", "Honest and really hard working guys to get every detail exactly what I needed.", 1, 0),
  story("Sean C.", "Lexus coupe", "Excellent team, true professionals. Highly efficient.", 0, 0),
  story("Imtiaz S.", "Toyota RAV4", "I always get my car cleaned here, the service is very good.", 0, 0),
]

const tickerQuotes: TickerQuote[] = [
  ["Tanim A.", "Best handwash in Brooklyn."],
  ["Ingrid M.", "They cleaned it like it was their own and left it smelling so good."],
  ["SAT1600", "Amazing attention to detail and great friendly service."],
  ["Najnin A.", "Best guy. I love his work, 10/10."],
  ["Maeve K.", "The price is low, especially for the service."],
  ["Taneish S.", "They left it shining on the inside and out."],
  ["ahmed13", "The best car wash in Brooklyn"],
].map(([name, quote]) => {
  quoteFrom(name, quote)
  return { name, quote }
})

const moreReviews = ["Bri D.", "Hadia D.", "Foyez A."].map(getReview)

export default function ReviewsSection() {
  return (
    <section aria-labelledby="reviews-title" className="band border-y border-line bg-canvas">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <Reveal>
          <h2 id="reviews-title">Their cars, their words</h2>
        </Reveal>
        <Reveal delay={60}>
          <a href={site.maps.place} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-card py-1">
            <span className="font-display text-[clamp(64px,7vw,96px)] leading-none text-ink">
              {site.rating.score}
            </span>
            <span className="leading-tight">
              <Stars label={`${site.rating.score} out of 5 stars`} className="text-lg" />
              <span className="mt-1 block font-bold group-hover:underline">
                {site.rating.reviewCount}+ {site.rating.source} reviews
              </span>
            </span>
          </a>
        </Reveal>
      </div>

      <div className="mt-10 md:mt-12">
        <ReviewTicker quotes={tickerQuotes} />
      </div>

      <div className="wrap mt-10 md:mt-12">
        <Reveal>
          <ReviewStories stories={stories} />
        </Reveal>

        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {moreReviews.map((review, i) => (
            // Phones show one, the Reviews page has the rest
            <li key={review.name} className={i > 0 ? "max-md:hidden" : undefined}>
              <Reveal delay={i * 60} className={cn(cardStyles(), "flex h-full flex-col p-6")}>
                <Stars />
                <blockquote className="mt-3 flex-1">“{review.text}”</blockquote>
                <p className="mt-4 text-sm">
                  <b>{review.name}</b> <span className="text-muted">{review.source}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10 flex justify-end">
          <Link href="/reviews" className="btn btn-outline group">
            Read more reviews <ArrowIcon />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
