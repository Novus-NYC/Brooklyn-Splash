import Image from "next/image"
import Link from "next/link"
import { startingPrice } from "@/lib/data/packages"
import { ctas } from "@/lib/data/site"
import HeroClip from "@/lib/components/ui/hero-clip"
import PageHero, { heroFrameClass, heroStickerClass } from "@/lib/components/layout/page-hero"

const frameClass = `absolute ${heroFrameClass}`

// The foam going on (a real clip from the lot), then the finish (a customer's photo)
function WashScene() {
  return (
    <div className="relative mx-auto aspect-[10/9] w-full max-w-[360px] sm:max-w-[520px] md:mr-0">
      <div className={`${frameClass} left-0 top-0 w-[58%]`}>
        <HeroClip
          video="/videos/clip-kia-foam.mp4"
          poster="/videos/clip-kia-foam-poster.jpg"
          label="A crew member foaming a white Kia at the Montauk Ave lot"
          end={6}
          className="aspect-[4/5]"
        />
      </div>
      <div className={`${frameClass} bottom-0 right-0 w-[46%]`}>
        <div className="relative aspect-[3/4]">
          <Image
            src="/images/review-sean-lexus.jpg"
            alt="A black Lexus coupe gleaming in the sun after its wash"
            fill
            sizes="(min-width: 1240px) 240px, (min-width: 768px) 20vw, 44vw"
            className="object-cover object-[50%_80%]"
          />
        </div>
      </div>
      {/* A sticker that jumps to the packages */}
      <a href="#packages" className={`absolute right-0 top-[3%] px-5 py-3 ${heroStickerClass}`}>
        <span className="block text-sm font-bold text-muted">Washes from</span>
        <span className="block font-display text-[clamp(30px,3.4vw,44px)] leading-none">${startingPrice}+</span>
      </a>
    </div>
  )
}

export default function ServicesHero() {
  return (
    <PageHero
      id="services-title"
      title={
        <>
          Every wash, <span className="accent-word inline-block text-brand-orange-light">by hand.</span>
        </>
      }
      lead="Three hand wash packages priced by the size of your vehicle, add-ons, steam detailing and a mobile pressure washing van."
      actions={
        <Link href={ctas.book.href} className="btn btn-primary">
          {ctas.book.label}
        </Link>
      }
      art={<WashScene />}
    />
  )
}
