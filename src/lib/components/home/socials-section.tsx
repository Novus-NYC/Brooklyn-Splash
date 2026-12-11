import { socialClips } from "@/lib/data/social-clips"
import { socials } from "@/lib/data/site"
import ClipPlayer from "@/lib/components/ui/clip-player"
import { ArrowIcon, socialIcons } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"

// Desktop only: tilted frames would be clipped by the swipe row on smaller screens
const tilts = [
  "lg:-rotate-3",
  "lg:translate-y-14 lg:rotate-2",
  "lg:translate-y-4 lg:-rotate-2",
  "lg:translate-y-16 lg:rotate-3",
]

export default function SocialsSection() {
  if (socialClips.length === 0) return null

  return (
    <section aria-labelledby="social-title" className="bubbles band overflow-hidden bg-navy text-white">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.5fr)] lg:items-center lg:gap-16">
        <Reveal className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-end md:max-lg:gap-x-10">
          <div>
            <h2 id="social-title">
              Watch the <span className="accent-word text-brand-orange-light">wash</span>
            </h2>
            <p className="mt-4 max-w-[36ch] text-lg text-white/80">
              Real washes from the lot, straight from our socials. Tap a video to play it.
            </p>
          </div>

          <ul className="mt-7 max-w-sm border-t border-white/15 md:max-lg:mt-0 md:max-lg:max-w-none" aria-label="Follow Brooklyn Splash">
            {socials.map((social) => {
              const Icon = socialIcons[social.name]
              return (
                <li key={social.name} className="border-b border-white/15">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-16 items-center gap-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className="grid size-11 flex-none place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-brand-orange group-hover:text-ink">
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <b className="block">{social.name}</b>
                      <span className="block truncate text-[15px] text-white/70">{social.handle}</span>
                    </span>
                    <ArrowIcon className="text-xl text-brand-orange-light" />
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>

        <ul className="no-scrollbar -mx-[max(4vw,18px)] flex snap-x snap-mandatory scroll-px-[max(4vw,18px)] gap-4 overflow-x-auto px-[max(4vw,18px)] pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-16">
          {socialClips.map((clip, i) => (
            <li
              key={clip.video}
              className={`w-[46vw] max-w-[210px] flex-none snap-start lg:w-auto lg:max-w-none lg:transition-transform lg:duration-300 lg:hover:rotate-0 ${tilts[i % tilts.length]}`}
            >
              <Reveal delay={i * 80}>
                <div className="relative rounded-[24px] bg-ink p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.4)] ring-1 ring-white/20">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-3 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-ink/80"
                  />
                  <ClipPlayer {...clip} />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
