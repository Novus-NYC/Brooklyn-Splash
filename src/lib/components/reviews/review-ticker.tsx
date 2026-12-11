"use client"

import { useState } from "react"

export type TickerQuote = { quote: string; name: string }

export default function ReviewTicker({ quotes }: { quotes: TickerQuote[] }) {
  const [paused, setPaused] = useState(false)

  const band = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {quotes.map(({ quote, name }) => (
        <li key={quote} className="flex items-center gap-12 whitespace-nowrap">
          <span>
            “{quote}” <span className="font-sans text-base font-bold">{name}</span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-current">
            <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" />
          </svg>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute inset-x-[-5%] top-1/2 h-14 -translate-y-1/2 rotate-[3deg] bg-surface shadow-[0_2px_12px_rgba(13,27,61,0.12)]" />
      <div className="group relative -rotate-[1.5deg] overflow-hidden bg-brand-orange py-4 font-display text-[clamp(18px,2vw,24px)] text-navy">
        <div
          className={`flex w-max motion-safe:animate-[ticker_55s_linear_infinite] group-hover:[animation-play-state:paused] ${
            paused ? "[animation-play-state:paused]" : ""
          }`}
        >
          {band(false)}
          {band(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="absolute right-[max(4vw,18px)] top-full mt-4 hidden min-h-11 items-center rounded-btn px-2 text-sm font-bold text-muted hover:text-ink motion-safe:inline-flex"
      >
        {paused ? "Play quotes" : "Pause quotes"}
      </button>
    </div>
  )
}
