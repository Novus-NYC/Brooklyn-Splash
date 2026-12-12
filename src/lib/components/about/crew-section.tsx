import Image from "next/image"
import { quoteFrom } from "@/lib/data/reviews"
import Reveal from "@/lib/components/ui/reveal"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"
import { palette } from "@/lib/theme"

// TODO: confirm Leo's role with the owner, and ask for portraits of John and Leo.
const crew = [
  { name: "John", role: "Owner", reviewer: "Maeve K.", quote: "John, the owner, was so friendly and kind" },
  { name: "Leo", role: "Crew", reviewer: "Bri D.", quote: "Special shoutout to John and Leo" },
]

export default function CrewSection() {
  return (
    <section aria-labelledby="crew-title" className="bubbles bg-navy text-white">
      <Splash
        index={0}
        flip
        back={palette.navyLine}
        front={palette.canvas}
        accent={palette.navyLine}
        className={`-mt-px ${wideSplashHeight}`}
      />
      <div className="wrap grid items-center gap-x-16 gap-y-10 py-8 md:py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal className="mx-auto w-full max-w-[560px]">
          <div className="relative aspect-[781/640] -rotate-1 overflow-hidden rounded-[20px] ring-[6px] ring-white/10">
            <Image
              src="/images/crew-shirt.jpg"
              alt="A crew member foaming a car hood by hand while another, in a blue Brooklyn Splash shirt, works beside him"
              fill
              sizes="(min-width: 1024px) 480px, 92vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 id="crew-title">Meet the crew</h2>
            <p className="mt-4 max-w-[44ch] text-lg text-navy-text">
              Customers mention them by name in their reviews. On the lot, look for the blue Brooklyn Splash shirts.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {crew.map((member, i) => {
              const review = quoteFrom(member.reviewer, member.quote)
              return (
                <li key={member.name}>
                  <Reveal delay={i * 60} className="h-full border-t-[3px] border-brand-orange-light pt-4">
                    <h3 className="text-[28px]">{member.name}</h3>
                    <p className="text-sm font-bold uppercase tracking-[1.5px] text-brand-orange-light">{member.role}</p>
                    <figure className="mt-4">
                      <blockquote className="text-lg leading-snug text-white/90">“{member.quote}.”</blockquote>
                      <figcaption className="mt-1 text-sm text-navy-text">
                        {review.name}, {review.source} review
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <Splash index={1} back={palette.navyLine} front={palette.canvas} accent="#DCE9FB" className={`-mb-px ${wideSplashHeight}`} />
    </section>
  )
}
