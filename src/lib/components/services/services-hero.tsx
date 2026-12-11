import Image from "next/image"
import Link from "next/link"
import { startingPrice } from "@/lib/data/packages"
import { ctas } from "@/lib/data/site"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"

const jumpLinks = [
  { label: "Packages", href: "#packages" },
  { label: "Add-ons", href: "#add-ons" },
  { label: "Mobile van", href: "#mobile" },
  { label: "Good to know", href: "#faq" },
]

export default function ServicesHero() {
  return (
    <section aria-labelledby="services-title" className="bubbles relative overflow-hidden bg-navy text-white">
      <div className="wrap grid items-center gap-x-16 gap-y-12 pb-4 pt-28 md:pt-36 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pb-0">
        <div>
          <p className="text-sm font-bold uppercase tracking-[2px] text-brand-orange-light">Services &amp; prices</p>
          <h1
            id="services-title"
            className="mt-3 text-[clamp(42px,5.4vw,76px)] leading-[1.02] [text-shadow:3px_3px_0_rgba(0,0,0,0.3)]"
          >
            Every wash, <span className="accent-word inline-block text-brand-orange-light">by hand.</span>
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg text-white/85 md:text-[19px]">
            Three hand wash packages priced by the size of your vehicle, add-ons, steam detailing and a mobile
            pressure washing van.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={ctas.book.href} className="btn btn-primary">
              {ctas.book.label}
            </Link>
            <Link href={ctas.van.href} className="btn btn-ghost hover:bg-white hover:text-navy">
              {ctas.van.label}
            </Link>
          </div>

          <nav aria-label="On this page" className="mt-10 border-t border-white/15 pt-5">
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {jumpLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-bold text-white/80 underline-offset-[6px] hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] pb-8 pl-6 lg:mr-0">
          <div className="relative aspect-[5/4] rotate-2 overflow-hidden rounded-[20px] ring-[6px] ring-white/10 md:aspect-[4/5]">
            <Image
              src="/images/crew-shirt.jpg"
              alt="A crew member foaming a car hood by hand while another, in a Brooklyn Splash shirt, works beside him"
              fill
              preload
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 90vw"
              className="object-cover object-[55%_center]"
            />
          </div>
          <p className="absolute bottom-0 left-0 -rotate-6 rounded-[16px] bg-brand-orange px-5 py-3.5 text-ink shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
            <span className="block text-sm font-extrabold uppercase tracking-[1.5px]">Washes from</span>
            <span className="block font-display text-[44px] leading-none">${startingPrice}+</span>
          </p>
        </div>
      </div>

      <Splash
        variant="wide"
        index={0}
        back="#003CA6"
        backOpacity={0.55}
        edge="#FC4E00"
        front="#F2F6FB"
        accent="#FFFFFF"
        className={`-mb-px ${wideSplashHeight}`}
      />
    </section>
  )
}
