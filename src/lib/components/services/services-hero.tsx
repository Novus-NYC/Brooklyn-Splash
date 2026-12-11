import Image from "next/image"
import Link from "next/link"
import { startingPrice } from "@/lib/data/packages"
import { ctas } from "@/lib/data/site"
import PageHero from "@/lib/components/layout/page-hero"

const frameClass = "absolute overflow-hidden rounded-[16px] ring-[5px] ring-white shadow-[0_16px_34px_rgba(0,0,0,0.35)]"

// Foam, then the finish: real photos from customer reviews
function WashCollage() {
  return (
    <div className="relative mx-auto aspect-[10/9] w-full max-w-[520px] md:mr-0">
      <div className={`${frameClass} left-0 top-[8%] w-[74%] -rotate-2`}>
        <div className="relative aspect-[16/10]">
          <Image
            src="/images/review-boruch-foam.jpg"
            alt="A crew member spraying foam over a white car at the lot"
            fill
            preload
            sizes="(min-width: 1240px) 380px, (min-width: 768px) 34vw, 70vw"
            className="object-cover object-[60%_center]"
          />
        </div>
      </div>
      <div className={`${frameClass} right-0 top-0 w-[38%] rotate-3`}>
        <div className="relative aspect-[3/4]">
          <Image
            src="/images/review-sean-lexus.jpg"
            alt="A black Lexus coupe gleaming in the sun after its wash"
            fill
            sizes="(min-width: 1024px) 200px, 36vw"
            className="object-cover object-[50%_85%]"
          />
        </div>
      </div>
      <div className={`${frameClass} bottom-0 right-[10%] w-[44%] -rotate-1`}>
        <div className="relative aspect-[4/3]">
          <Image
            src="/images/review-imtiaz-rav4.jpg"
            alt="A white and black Toyota RAV4 after its wash"
            fill
            sizes="(min-width: 1024px) 230px, 42vw"
            className="object-cover object-[50%_80%]"
          />
        </div>
      </div>
      {/* Orange like a button, so it works as one */}
      <a
        href="#packages"
        className="absolute bottom-[6%] left-[2%] -rotate-6 rounded-[16px] bg-brand-orange px-5 py-3 text-ink shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition hover:-rotate-3 hover:bg-brand-orange-hover"
      >
        <span className="block text-xs font-extrabold uppercase tracking-[1.5px]">Washes from</span>
        <span className="block font-display text-[clamp(32px,3.4vw,44px)] leading-none">${startingPrice}+</span>
      </a>
    </div>
  )
}

export default function ServicesHero() {
  return (
    <PageHero
      id="services-title"
      eyebrow="Services & prices"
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
      art={<WashCollage />}
    />
  )
}
