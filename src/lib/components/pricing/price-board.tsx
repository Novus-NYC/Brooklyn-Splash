"use client"

import { useState } from "react"
import { packages, vehicleSizes, type VehicleSize } from "@/lib/data/packages"
import { StarIcon } from "@/lib/components/ui/icons"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { palette } from "@/lib/theme"

type PriceBoardProps = {
  heading: React.ReactNode
  // "preview" for the homepage, "full" for the Services page
  detail?: "preview" | "full"
}

function CheckList({ items, dark }: { items: string[]; dark: boolean }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 leading-snug">
          <svg aria-hidden="true" viewBox="0 0 16 16" className={`mt-[3px] size-4 shrink-0 ${dark ? "text-brand-sky" : "text-brand-blue"}`}>
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  )
}

// A low wave along the bottom of the featured card only
function FeaturedWave() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
      <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-9 w-full">
        <path d="M0 40V14C60 4 120 22 200 14S330 2 400 12V40Z" fill={palette.blue} fillOpacity="0.4" />
        <path d="M0 40V26C80 16 140 34 220 26S340 16 400 24V40Z" fill={palette.blue} />
      </svg>
    </div>
  )
}

export default function PriceBoard({ heading, detail = "preview" }: PriceBoardProps) {
  const [size, setSize] = useState<VehicleSize>("sedan")
  const sizeName = vehicleSizes.find((s) => s.id === size)?.plural

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        {heading}
        <fieldset className="w-full sm:w-auto">
          <legend className="mb-2 text-sm font-bold text-muted">Prices for</legend>
          <div className="relative grid grid-cols-3 rounded-full bg-navy p-1.5">
            <span
              aria-hidden="true"
              className="absolute inset-y-1.5 left-1.5 w-[calc((100%-12px)/3)] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${vehicleSizes.findIndex((s) => s.id === size) * 100}%)` }}
            />
            {vehicleSizes.map((option) => (
              <label
                key={option.id}
                className="relative flex min-h-11 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-4 text-[15px] font-bold text-white/75 transition-colors duration-300 hover:text-white has-[:checked]:text-navy has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-orange sm:px-6"
              >
                <input
                  type="radio"
                  name="vehicle-size"
                  value={option.id}
                  checked={size === option.id}
                  onChange={() => setSize(option.id)}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing starting prices for {sizeName}.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {packages.map((pkg) => {
          const popular = pkg.popular === true
          return (
            <article
              key={pkg.name}
              className={cn(
                // Light cards are raised: a firmer edge so they hold their shape on the white section
                cardStyles({ tone: popular ? "navy" : "light", raised: true }),
                "relative flex flex-col gap-5 p-7 pt-9",
                popular && "pb-16",
              )}
            >
              {popular && (
                // Sits on the card's top edge, centered
                <p className="absolute left-1/2 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-navy bg-white px-3.5 py-1 text-sm font-bold text-navy">
                  <StarIcon className="text-brand-blue" />
                  Most popular
                </p>
              )}

              <div className="flex items-end justify-between gap-3 lg:block">
                <h3 className="text-[24px]">{pkg.name}</h3>
                <p className="shrink-0 text-right font-display leading-none lg:mt-4 lg:text-left">
                  <span className="text-[clamp(48px,5vw,68px)]">${pkg.prices[size]}</span>
                  <span className={`ml-0.5 align-top text-3xl ${popular ? "text-navy-text" : "text-muted"}`}>+</span>
                  <span className={`mt-1 block font-sans text-sm font-medium ${popular ? "text-navy-text" : "text-muted"}`}>{sizeName}</span>
                </p>
              </div>

              <div className={`h-px ${popular ? "bg-navy-line" : "bg-line"}`} />

              <div className="grid gap-3">
                {detail === "preview" ? (
                  <CheckList items={pkg.highlights} dark={popular} />
                ) : (
                  <>
                    <p className="font-bold">Interior</p>
                    <CheckList items={pkg.interior} dark={popular} />
                    <p className="font-bold">Exterior</p>
                    <CheckList items={pkg.exterior} dark={popular} />
                  </>
                )}
              </div>
              {popular && <FeaturedWave />}
            </article>
          )
        })}
      </div>
    </div>
  )
}
