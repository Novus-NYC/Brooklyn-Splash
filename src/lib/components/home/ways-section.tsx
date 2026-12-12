import Link from "next/link"
import { mobileServices } from "@/lib/data/packages"
import { ctas, site } from "@/lib/data/site"
import { ArrowIcon } from "@/lib/components/ui/icons"
import { LotIllustration, VanStreetIllustration } from "@/lib/components/ui/illustrations"
import Reveal from "@/lib/components/ui/reveal"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Twin cards: illustration on top, navy copy below, buttons lined up at the bottom
const panelClass = cn(cardStyles({ tone: "navy" }), "flex flex-col overflow-hidden")
const artClass = "relative"
const bodyClass = "flex flex-1 flex-col items-start p-7 md:p-9"
const eyebrowClass = "text-sm font-bold uppercase tracking-[2px] text-brand-sky"
const panelTitleClass = "mt-2 text-[clamp(26px,2.8vw,34px)]"

// A shallow wave where the illustration meets the navy copy
function SeamWave({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 20"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 -bottom-px h-4 w-full text-navy md:h-5 ${flip ? "-scale-x-100" : ""}`}
    >
      <path d="M0 20V11C70 2 130 2 200 10S330 19 400 7V20Z" fill="currentColor" />
    </svg>
  )
}

export default function WaysSection() {
  return (
    <section aria-labelledby="ways-title" className="band border-y border-line bg-canvas">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 id="ways-title">At the lot, or at your door</h2>
          <p className="lead">Two ways to get clean with Brooklyn Splash.</p>
        </Reveal>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          <Reveal className={panelClass}>
            <div className={`${artClass} bg-brand-blue-soft`}>
              <LotIllustration className="block h-auto w-full" />
              <SeamWave />
            </div>
            <div className={bodyClass}>
              <p className={eyebrowClass}>At our lot</p>
              <h3 className={panelTitleClass}>Hand wash and detailing</h3>
              <p className="mt-2 max-w-[42ch] text-white/85">
                Pull up to {site.address.street} for a Minor, Major or Ultimate Splash. Sedans, SUVs and bigger
                vehicles.
              </p>
              <div className="mt-auto pt-6">
                <Link href={ctas.book.href} className="btn btn-primary group">
                  {ctas.book.label} <ArrowIcon />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={60} className={panelClass}>
            <div className={`${artClass} bg-brand-blue-soft`}>
              <VanStreetIllustration className="block h-auto w-full" />
              <SeamWave flip />
            </div>
            <div className={bodyClass}>
              <p className={eyebrowClass}>Mobile service</p>
              <h3 className={panelTitleClass}>Mobile pressure washing</h3>
              <p className="mt-2 max-w-[42ch] text-white/85">
                The van brings the pressure washer to you: {mobileServices.join(", ").toLowerCase()}.
              </p>
              <div className="mt-auto pt-6">
                <Link href={ctas.van.href} className="btn btn-ghost group hover:bg-white hover:text-navy">
                  {ctas.van.label} <ArrowIcon />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
