import { servicesFaq } from "@/lib/data/faq"
import { quoteFrom } from "@/lib/data/reviews"
import Reveal from "@/lib/components/ui/reveal"

const priceQuote = "they work with me on the price to do exactly what I need"
const priceReview = quoteFrom("Boruch N.", priceQuote)

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="band pt-10 md:pt-14">
      <div className="wrap grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <h2 id="faq-title">Good to know</h2>
          <p className="lead mt-3">The questions we hear most at the lot.</p>
          <figure className="mt-8 max-w-[38ch] border-l-[3px] border-brand-blue pl-4">
            <blockquote className="text-lg font-bold leading-snug">“…{priceQuote}.”</blockquote>
            <figcaption className="mt-1 text-sm text-muted">
              {priceReview.name}, {priceReview.source} review
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={60} className="border-t-[3px] border-navy">
          {servicesFaq.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-sunk text-xl leading-none text-navy transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 pr-14 text-muted">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
