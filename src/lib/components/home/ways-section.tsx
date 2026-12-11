import Link from "next/link"
import { mobileServices } from "@/lib/data/packages"
import { ctas, site } from "@/lib/data/site"
import { ArrowIcon } from "@/lib/components/ui/icons"
import { LotIllustration, VanStreetIllustration } from "@/lib/components/ui/illustrations"
import Reveal from "@/lib/components/ui/reveal"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"

const panelClass = "relative flex min-h-[500px] flex-col overflow-hidden rounded-[20px] lg:min-h-[560px]"
const eyebrowClass = "text-xs font-bold uppercase tracking-[2px] text-brand-orange-light"
const panelTitleClass = "mt-2 text-[clamp(26px,2.8vw,34px)]"

export default function WaysSection() {
  return (
    <section aria-labelledby="ways-title" className="bubbles bg-brand-blue text-white">
      <Splash
        variant="wide"
        index={1}
        flip
        back="#2F66C8"
        front="#F2F6FB"
        accent="#2F66C8"
        className={`-mt-px ${wideSplashHeight}`}
      />
      <div className="wrap py-6 md:py-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="ways-title">At the lot, or at your door</h2>
          <p className="lead text-white/85">Two ways to get clean with Brooklyn Splash.</p>
        </Reveal>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          <Reveal className={`${panelClass} justify-end bg-[#E4E8EF]`}>
            <LotIllustration className="absolute inset-x-0 top-0 h-auto w-full" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-navy from-55% to-navy/0" />
            <div className="relative p-7 md:p-9">
              <p className={eyebrowClass}>At our lot</p>
              <h3 className={panelTitleClass}>Hand wash and detailing</h3>
              <p className="mt-2 max-w-[42ch] text-white/85">
                Pull up to {site.address.street} for a Minor, Major or Ultimate Splash. Sedans, SUVs and bigger
                vehicles.
              </p>
              <Link href={ctas.book.href} className="btn btn-primary group mt-6">
                {ctas.book.label} <ArrowIcon />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={60} className={`${panelClass} justify-start bg-brand-blue-soft`}>
            <VanStreetIllustration className="absolute inset-x-0 bottom-0 h-auto w-full" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[64%] bg-gradient-to-b from-navy from-55% to-navy/0" />
            <div className="relative p-7 md:p-9">
              <p className={eyebrowClass}>Mobile service</p>
              <h3 className={panelTitleClass}>Mobile pressure washing</h3>
              <p className="mt-2 max-w-[42ch] text-white/85">
                The van brings the pressure washer to you: {mobileServices.join(", ").toLowerCase()}.
              </p>
              <Link href={ctas.van.href} className="btn btn-primary group mt-6">
                {ctas.van.label} <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
      <Splash variant="wide" back="#2F66C8" front="#FFFFFF" accent="#DCE9FB" className={`-mb-px ${wideSplashHeight}`} />
    </section>
  )
}
