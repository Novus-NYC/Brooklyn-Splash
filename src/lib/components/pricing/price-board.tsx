"use client"

import { useState } from "react"
import { packages, vehicleSizes, type VehicleSize } from "@/lib/data/packages"
import { StarIcon } from "@/lib/components/ui/icons"
import Splash from "@/lib/components/ui/splash"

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
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className={`mt-[3px] size-4 shrink-0 ${dark ? "text-brand-orange-light" : "text-brand-orange-text"}`}
          >
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  )
}

function BottomSplash({ index, dark }: { index: number; dark: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
      <Splash
        variant="card"
        index={index}
        back={dark ? "#B83A00" : "#BBD7FA"}
        front={dark ? "#FC4E00" : "#DCE9FB"}
        accent={dark ? "#FF7A3D" : "#9CC8FF"}
        className="absolute inset-x-0 bottom-0"
      />
    </div>
  )
}

// Room for each card's wave, which rises from Minor to Ultimate
const tierPadding = ["pb-20", "pb-28", "pb-32"]

export default function PriceBoard({ heading, detail = "preview" }: PriceBoardProps) {
  const [size, setSize] = useState<VehicleSize>("sedan")
  const sizeName = vehicleSizes.find((s) => s.id === size)?.plural

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        {heading}
        <fieldset className="w-full sm:w-auto">
          <legend className="mb-2 text-sm font-bold text-muted">Prices for</legend>
          <div className="relative grid grid-cols-3 rounded-full bg-navy p-1.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]">
            <span
              aria-hidden="true"
              className="absolute inset-y-1.5 left-1.5 w-[calc((100%-12px)/3)] rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out"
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

      <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:gap-5">
        {packages.map((pkg, i) => {
          const dark = pkg.popular === true
          return (
            <article
              key={pkg.name}
              className={`relative flex flex-col gap-5 rounded-[20px] px-7 pt-9 ${tierPadding[i] ?? "pb-28"} ${
                dark ? "bg-navy text-white lg:-my-4 lg:pt-12" : "border border-line bg-surface"
              }`}
            >
              {dark && (
                <p className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-md border-2 border-brand-orange bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[1.5px] text-navy">
                  <StarIcon className="text-brand-orange" />
                  Most popular
                </p>
              )}

              <div className="relative flex items-end justify-between gap-3 lg:block">
                <h3 className="text-[24px]">{pkg.name}</h3>
                <p className="shrink-0 text-right font-display font-black leading-none lg:mt-4 lg:text-left">
                  <span className="text-[clamp(48px,5vw,68px)]">${pkg.prices[size]}</span>
                  <span className={`ml-0.5 align-top text-3xl ${dark ? "text-brand-orange-light" : "text-brand-orange-text"}`}>+</span>
                  <span className={`mt-1 block font-sans text-sm font-medium ${dark ? "text-navy-text" : "text-muted"}`}>{sizeName}</span>
                </p>
              </div>

              <div className={`relative h-px ${dark ? "bg-navy-line" : "bg-line"}`} />

              <div className="relative grid gap-3">
                {detail === "preview" ? (
                  <CheckList items={pkg.highlights} dark={dark} />
                ) : (
                  <>
                    <p className="font-bold">Interior</p>
                    <CheckList items={pkg.interior} dark={dark} />
                    <p className="font-bold">Exterior</p>
                    <CheckList items={pkg.exterior} dark={dark} />
                  </>
                )}
              </div>

              <BottomSplash index={i} dark={dark} />
            </article>
          )
        })}
      </div>
    </div>
  )
}
