import { site } from "@/lib/data/site"
import { Stars } from "@/lib/components/ui/icons"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"
import { palette } from "@/lib/theme"

type PageHeroProps = {
  id: string
  eyebrow: string
  title: React.ReactNode
  lead: React.ReactNode
  actions?: React.ReactNode
  // Right-hand artwork, different on every page
  art: React.ReactNode
  tone?: "navy" | "blue"
  // Background of the section below, so the splash runs straight into it
  next?: "canvas" | "surface"
}

const tones = {
  navy: { section: "bg-navy", back: palette.blue },
  blue: { section: "bg-brand-blue", back: palette.navy },
}

// Shared hero for every page except the homepage: same structure, its own art and tone.
export default function PageHero({ id, eyebrow, title, lead, actions, art, tone = "navy", next = "canvas" }: PageHeroProps) {
  const colors = tones[tone]
  return (
    <section aria-labelledby={id} className={`bubbles relative overflow-hidden text-white ${colors.section}`}>
      <div className="wrap grid items-center gap-x-14 gap-y-12 pb-2 pt-28 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:pt-36">
        <div>
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[2.5px] text-brand-orange-light">
            <span aria-hidden="true" className="h-[3px] w-9 rounded-full bg-brand-orange-light" />
            {eyebrow}
          </p>
          <h1
            id={id}
            className="mt-4 text-[clamp(42px,5.4vw,76px)] leading-[1.02] [text-shadow:3px_3px_0_rgba(0,0,0,0.3)]"
          >
            {title}
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg text-white/85 md:text-[19px]">{lead}</p>
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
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
        </div>

        <div className="relative">{art}</div>
      </div>

      <Splash
        index={0}
        back={colors.back}
        backOpacity={0.55}
        edge={palette.orange}
        front={next === "canvas" ? palette.canvas : palette.surface}
        accent={palette.surface}
        className={`-mb-px ${wideSplashHeight}`}
      />
    </section>
  )
}
