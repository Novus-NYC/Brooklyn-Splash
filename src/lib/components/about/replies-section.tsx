import { getReview } from "@/lib/data/reviews"
import { site } from "@/lib/data/site"
import { ArrowIcon, Stars } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Short reviews whose owner replies show the house sign-off
const exchanges = ["Tanim A.", "SAT1600", "Sean C."].map(getReview)

export default function RepliesSection() {
  return (
    <section aria-labelledby="replies-title" className="band bg-canvas">
      <div className="wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal className="lg:sticky lg:top-32">
          <h2 id="replies-title">
            Brooklyn Splash <span className="accent-word">appreciate you.</span>
          </h2>
          <p className="lead mt-5">
            That’s how the owner signs off replies to Google reviews. Here are a few, word for word.
          </p>
          <a
            href={site.maps.place}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline group mt-7"
          >
            Read every review on Google <ArrowIcon />
          </a>
        </Reveal>

        <ol className="grid gap-6">
          {exchanges.map((review, i) => (
            <li key={review.name}>
              <Reveal delay={i * 60} className="grid gap-3">
                <figure className={cn(cardStyles(), "max-w-[92%] rounded-bl-md p-5 md:p-6")}>
                  <Stars className="text-sm" />
                  <blockquote className="mt-2 text-lg leading-snug">“{review.text}”</blockquote>
                  <figcaption className="mt-2 text-sm text-muted">
                    <b className="text-ink">{review.name}</b>, {review.source} review
                  </figcaption>
                </figure>
                {review.reply && (
                  <figure className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-navy p-5 text-white md:p-6">
                    <blockquote className="text-lg font-bold leading-snug">{review.reply}</blockquote>
                    <figcaption className="mt-1 text-sm text-navy-text">Reply from the owner</figcaption>
                  </figure>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
