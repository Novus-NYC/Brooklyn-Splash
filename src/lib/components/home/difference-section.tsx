import Image from "next/image"
import Link from "next/link"
import { site } from "@/lib/data/site"
import { ArrowIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"

const differences = [
  {
    title: "Brushless hand wash",
    text: "No tunnel and no spinning brushes. Every car is foamed, washed with mitts and dried by hand.",
  },
  {
    title: "Steam detailing",
    text: "Premium details use steam to lift dirt from seats, carpets and leather with less water.",
  },
  {
    // TODO: confirm which eco-friendly products are used, then mention them here.
    title: "Eco-friendly from day one",
    text: "Brooklyn Splash started as an eco-friendly car wash, gentler on your car and on the block.",
  },
  {
    title: "Black-owned, owner on the lot",
    text: `Open since ${site.opened.month} ${site.opened.year}. Customers know John and the crew by name.`,
  },
]

const [lead, ...supporting] = differences

export default function DifferenceSection() {
  return (
    <section aria-labelledby="different-title" className="band bg-surface">
      <div className="wrap grid items-center gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal className="relative pb-12 pr-[18%] sm:pb-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/crew-shirt.jpg"
              alt="A crew member foaming a car hood by hand while another, in a Brooklyn Splash shirt, works beside him"
              fill
              sizes="(min-width: 1240px) 420px, (min-width: 1024px) 34vw, 76vw"
              className="object-cover object-[60%_center]"
            />
          </div>
          {/* TODO: swap for a sharper photo. This still from a review video is only 360px wide, so it stays small. */}
          <div className="absolute bottom-0 right-0 aspect-[3/4] w-[44%] overflow-hidden rounded-2xl border-[6px] border-surface shadow-sm">
            <Image
              src="/videos/review-ahmed-poster.jpg"
              alt="A dark sedan covered in foam during a hand wash, from a customer's review video"
              fill
              sizes="(min-width: 1024px) 220px, 40vw"
              className="object-cover object-[center_70%]"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 id="different-title">What makes us different</h2>
          </Reveal>
          {/* One lead difference, then three supporting ones */}
          <Reveal className="mt-9 border-t-[3px] border-navy pt-5">
            <p className="text-sm font-bold uppercase tracking-[2px] text-brand-orange-text">The Brooklyn Splash difference</p>
            <h3 className="mt-2 text-[clamp(26px,2.6vw,34px)]">{lead.title}</h3>
            <p className="mt-3 max-w-[46ch] text-lg text-muted">{lead.text}</p>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-3">
            {supporting.map(({ title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 60} className="border-t-2 border-line pt-4">
                  <h3 className="text-[18px]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-10">
            <Link href="/about" className="btn btn-outline group">
              Our story <ArrowIcon />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
