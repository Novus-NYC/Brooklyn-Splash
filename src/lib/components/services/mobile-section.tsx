import Image from "next/image"
import Link from "next/link"
import { mobileServices } from "@/lib/data/packages"
import { ctas, site } from "@/lib/data/site"
import { ArrowIcon, PhoneIcon, VanIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"

export default function MobileSection() {
  return (
    <section id="mobile" aria-labelledby="mobile-title" className="bubbles bg-brand-blue text-white">
      <Splash
        variant="wide"
        index={1}
        flip
        back="#2F66C8"
        front="#FFFFFF"
        accent="#2F66C8"
        className={`-mt-px ${wideSplashHeight}`}
      />
      <div className="wrap grid items-center gap-x-16 gap-y-10 py-6 md:py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <Reveal className="relative">
          <div className="relative aspect-[16/9] -rotate-1 overflow-hidden rounded-[20px] ring-[6px] ring-white/15">
            <Image
              src="/images/van.jpg"
              alt="The white Brooklyn Splash van at night, its side listing the mobile pressure washing services"
              fill
              sizes="(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 92vw"
              className="object-cover object-[45%_center]"
            />
          </div>
        </Reveal>

        <Reveal delay={60}>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-brand-orange-light">
            <VanIcon className="size-5" />
            We come to you
          </p>
          <h2 id="mobile-title" className="mt-3">
            Mobile pressure washing
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg text-white/85">
            The van brings the pressure washer to your business, block or driveway. Every job is quoted first.
          </p>
          <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {mobileServices.map((service) => (
              <li key={service} className="flex gap-2.5 leading-snug">
                <span aria-hidden="true" className="mt-[9px] size-2 shrink-0 rounded-full bg-brand-orange-light" />
                {service}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={ctas.van.href} className="btn btn-primary group">
              {ctas.van.label} <ArrowIcon />
            </Link>
            <a href={site.phone.tel} className="btn btn-ghost hover:bg-white hover:text-brand-blue">
              <PhoneIcon className="size-5" />
              {site.phone.display}
            </a>
          </div>
        </Reveal>
      </div>
      <Splash variant="wide" back="#2F66C8" front="#F2F6FB" accent="#DCE9FB" className={`-mb-px ${wideSplashHeight}`} />
    </section>
  )
}
