import Link from "next/link"
import { quoteFrom } from "@/lib/data/reviews"
import { ctas, site } from "@/lib/data/site"
import PageHero from "@/lib/components/layout/page-hero"
import { Stars } from "@/lib/components/ui/icons"

const heroQuotes = [
  { name: "Hadia D.", quote: "I honestly couldn’t believe the difference when I saw my car.", tilt: "-rotate-2", place: "md:mr-12" },
  { name: "Taneish S.", quote: "Brooklyn Splash is the Ultimate Splash experience for your car.", tilt: "rotate-2", place: "ml-8 -mt-3 md:ml-16" },
].map((q) => ({ ...q, review: quoteFrom(q.name, q.quote) }))

export default function ReviewsHero() {
  return (
    <PageHero
      id="reviews-title"
      eyebrow="Reviews"
      title={
        <>
          Brooklyn <span className="accent-word inline-block text-brand-orange-light">says it best.</span>
        </>
      }
      lead={`Every review here is copied word for word from ${site.rating.source}, with the photos customers posted after their wash and the owner’s replies.`}
      actions={
        <Link href={ctas.book.href} className="btn btn-primary">
          {ctas.book.label}
        </Link>
      }
      art={
        <div className="mx-auto grid w-full max-w-[480px] pb-6 md:mr-0">
          {heroQuotes.map(({ name, quote, tilt, place, review }) => (
            <figure
              key={name}
              className={`rounded-[20px] bg-surface p-6 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.35)] md:p-7 ${tilt} ${place}`}
            >
              <Stars label={null} className="text-sm" />
              <blockquote className="mt-2 font-display text-[clamp(19px,2vw,23px)] leading-snug text-navy">
                “{quote}”
              </blockquote>
              <figcaption className="mt-3 text-sm font-bold uppercase tracking-[1.5px] text-brand-orange-text">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      }
    />
  )
}
