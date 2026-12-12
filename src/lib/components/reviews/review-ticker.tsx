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
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 fill-current text-brand-blue">
            <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" />
          </svg>
        </li>
      ))}
    </ul>
  )

  return (
    <div>
      <div className="group overflow-hidden border-y border-line bg-surface py-4 font-display text-[clamp(18px,2vw,24px)] text-navy">
        <div
          className={`flex w-max motion-safe:animate-[ticker_55s_linear_infinite] group-hover:[animation-play-state:paused] ${
            paused ? "[animation-play-state:paused]" : ""
          }`}
        >
          {band(false)}
          {band(true)}
        </div>
      </div>
      <div className="wrap mt-2 hidden justify-end motion-safe:flex">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex min-h-11 items-center rounded-btn px-2 text-sm font-bold text-muted hover:text-ink"
        >
          {paused ? "Play quotes" : "Pause quotes"}
        </button>
      </div>
    </div>
  )
}
