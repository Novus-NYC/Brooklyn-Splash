import Image from "next/image"
import Link from "next/link"
import { startingPrice } from "@/lib/data/packages"
import { ctas, site } from "@/lib/data/site"
import { ClockIcon, PinIcon, Stars, TagIcon, VanIcon } from "@/lib/components/ui/icons"
import { SkylineSilhouette } from "@/lib/components/ui/illustrations"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"

const facts = [
  { Icon: PinIcon, title: site.address.street, text: `${site.address.city}, ${site.address.state} ${site.address.zip}` },
  { Icon: VanIcon, title: "Mobile van", text: "Fleets, property and more" },
  { Icon: TagIcon, title: `Washes from $${startingPrice}`, text: "Prices posted at the lot" },
  { Icon: ClockIcon, title: site.hours.days, text: site.hours.time },
]

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[640px] items-end overflow-hidden bg-ink text-white lg:min-h-[max(min(92vh,860px),720px)]"
    >
      <Image
        src="/images/crew-foam.jpg"
        alt="Two Brooklyn Splash crew members hand washing a foamed-up silver Honda"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[62%_35%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/0 md:via-ink/45" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/55 to-ink/0" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-ink/0" />
      <SkylineSilhouette
        fill="#FFFFFF"
        className="absolute inset-x-0 bottom-[clamp(48px,6vw,110px)] h-[clamp(90px,11vw,170px)] w-full opacity-[0.22]"
      />

      <div className="wrap relative pb-32 pt-32 lg:pb-36">
        <h1
          id="hero-title"
          className="max-w-[13ch] text-[clamp(42px,5.4vw,80px)] leading-[1.02] [text-shadow:3px_3px_0_rgba(0,0,0,0.35)]"
        >
          Spotless cars, done the <span className="accent-word inline-block text-brand-orange-light">Brooklyn way.</span>
        </h1>
        <p className="mt-5 max-w-[46ch] text-lg text-white/90 md:text-[19px]">
          Brushless hand washes and eco-friendly steam detailing, done by hand at our Brooklyn lot.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={ctas.book.href} className="btn btn-primary">
            {ctas.book.label}
          </Link>
          <Link href="/services" className="btn btn-ghost hover:bg-white hover:text-ink">
            See prices
          </Link>
        </div>
        <a
          href={site.maps.place}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-2.5 text-[15px] text-white/90 underline-offset-4 hover:text-white hover:underline"
        >
          <Stars label={null} />
          <span>
            <b>{site.rating.score}</b> out of 5 from {site.rating.reviewCount} {site.rating.source} reviews
          </span>
        </a>

        <ul
          aria-label="At a glance"
          className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/20 pt-6 md:pr-44 lg:grid-cols-4 lg:gap-x-0"
        >
          {facts.map(({ Icon, title, text }, i) => (
            <li key={title} className={`flex items-start gap-3 ${i > 0 ? "lg:border-l lg:border-white/20 lg:pl-6" : ""}`}>
              <Icon className="mt-0.5 size-7 shrink-0 text-brand-orange-light" />
              <p className="text-sm leading-snug text-white/80 md:text-[15px]">
                <b className="block text-white">{title}</b>
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* The spray starts at the nozzle in man.png: resize or move both together */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 120"
        className="absolute bottom-[41px] right-[calc(max(3vw,14px)+81px)] z-[2] h-[43px] w-[200px] overflow-visible md:bottom-[60px] md:right-[calc(max(3vw,14px)+142px)] md:h-[90px] md:w-[420px] lg:bottom-[38px] lg:h-[120px] lg:w-[560px]"
      >
        <path
          d="M556 30 C 430 20 260 40 40 104"
          fill="none"
          stroke="#DDEEFF"
          strokeWidth="7"
          strokeLinecap="round"
          className="animate-spray [stroke-dasharray:700] [stroke-dashoffset:700]"
        />
        <path
          d="M556 36 C 440 34 300 56 120 108"
          fill="none"
          stroke="#9CC8FF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".9"
          className="animate-spray [stroke-dasharray:700] [stroke-dashoffset:700]"
        />
        <g fill="#DDEEFF" className="animate-fade-in opacity-0">
          <circle cx="30" cy="96" r="6" />
          <circle cx="14" cy="82" r="4" />
          <circle cx="52" cy="84" r="3.5" />
          <circle cx="6" cy="104" r="3" />
          <circle cx="70" cy="96" r="3" />
        </g>
      </svg>
      <Image
        src="/images/man.png"
        alt=""
        width={349}
        height={420}
        className="absolute bottom-[18px] right-[max(3vw,14px)] z-[2] w-[84px] animate-rise md:bottom-[34px] md:w-[150px]"
      />

      <Splash
        variant="wide"
        index={1}
        back="#003CA6"
        backOpacity={0.55}
        edge="#FC4E00"
        front="#F2F6FB"
        accent="#FFFFFF"
        className={`absolute inset-x-0 -bottom-px ${wideSplashHeight}`}
      />
    </section>
  )
}
