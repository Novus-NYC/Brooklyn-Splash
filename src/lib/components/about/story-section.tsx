import Image from "next/image"
import { quoteFrom } from "@/lib/data/reviews"
import Reveal from "@/lib/components/ui/reveal"

const values = [
  { word: "Hand done", text: "Foam, mitts and a hand dry. No tunnel, no brushes." },
  { word: "Eco-minded", text: "Steam detailing that lifts dirt with far less water." },
  { word: "Customers first", text: "Fair prices, and the owner is on the lot." },
]

const ownQuote = "They cleaned it like it was their own"
const ownReview = quoteFrom("Ingrid M.", ownQuote)

export default function StorySection() {
  return (
    <section aria-labelledby="story-title" className="band pt-8 md:pt-12">
      <div className="wrap grid items-center gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Reveal className="relative pb-16 pr-[16%]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
            <Image
              src="/images/review-liam-drying.jpg"
              alt="A crew member hand drying a gray Mazda SUV at the lot"
              fill
              sizes="(min-width: 1240px) 470px, (min-width: 1024px) 38vw, 80vw"
              className="object-cover"
            />
          </div>
          <figure className="absolute bottom-0 right-0 w-[62%] -rotate-2 rounded-[16px] bg-brand-orange p-5 text-ink shadow-[0_14px_30px_rgba(13,27,61,0.2)] sm:p-6">
            <blockquote className="font-display text-[clamp(19px,2vw,24px)] leading-tight">“{ownQuote}.”</blockquote>
            <figcaption className="mt-2 text-sm font-bold">
              {ownReview.name}, {ownReview.source}
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <h2 id="story-title">We care about your car as much as you do</h2>
            <p className="lead mt-5">
              From the start, Brooklyn Splash was built to be eco-friendly and brushless. Every car is washed by hand,
              and premium detailing uses steam, which is gentler on the car and uses less water.
            </p>
            <p className="lead mt-4">
              Getting it done the Brooklyn way means doing it right, being friendly about it, and charging a fair
              price.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-3">
            {values.map(({ word, text }, i) => (
              <li key={word}>
                <Reveal delay={i * 60} className="border-t border-line pt-4">
                  <h3 className="text-[20px] text-navy">{word}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
