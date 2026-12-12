import Image from "next/image"
import { addOns } from "@/lib/data/packages"
import { quoteFrom } from "@/lib/data/reviews"
import Reveal from "@/lib/components/ui/reveal"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const steamQuote = "he shampooed the interior and it looks brand new"
const steamReview = quoteFrom("Maeve K.", steamQuote)
const steamPhoto = steamReview.photos?.[0]

export default function AddOnsSection() {
  return (
    <section id="add-ons" aria-labelledby="add-ons-title" className="band bg-surface">
      <div className="wrap grid items-start gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal>
          <h2 id="add-ons-title">Add-ons</h2>
          <p className="lead mt-3">Add any of these to a package. Ask at the lot or mention it when you book.</p>
          <ul className="mt-8 border-t-[3px] border-navy">
            {addOns.map((addOn) => (
              <li key={addOn.name} className="flex items-baseline gap-3 border-b border-line py-4 text-lg">
                <span className="font-bold">{addOn.name}</span>
                <span aria-hidden="true" className="flex-1 translate-y-[-4px] border-b-2 border-dotted border-line" />
                <span className="font-display text-[22px] text-navy">
                  ${addOn.price}
                  <span className="text-muted">+</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={60} className={cn(cardStyles({ tone: "navy" }), "overflow-hidden")}>
          {steamPhoto && (
            <div className="relative aspect-[16/10]">
              <Image
                src={steamPhoto.src}
                alt={steamPhoto.alt}
                fill
                sizes="(min-width: 1240px) 560px, (min-width: 1024px) 45vw, 92vw"
                className="object-cover"
                style={{ objectPosition: steamPhoto.position }}
              />
            </div>
          )}
          <div className="bubbles p-7 md:p-9">
            <p className="text-sm font-bold uppercase tracking-[2px] text-brand-sky">In the Ultimate Splash</p>
            <h3 className="mt-2 text-[clamp(26px,2.8vw,34px)]">Steam detailing</h3>
            <p className="mt-3 text-white/85">
              High-heat vapor lifts grime from seats, carpets, vents and leather, using far less water than a regular
              wash. Then the interior is shampooed, conditioned and fogged.
            </p>
            <figure className="mt-6 border-l-[3px] border-brand-sky pl-4">
              <blockquote className="text-lg font-bold leading-snug">“…{steamQuote}.”</blockquote>
              <figcaption className="mt-1 text-sm text-navy-text">
                {steamReview.name}, {steamReview.source} review
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
