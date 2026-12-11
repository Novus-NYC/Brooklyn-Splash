"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import type { ReviewPhoto } from "@/lib/data/reviews"
import { Stars } from "@/lib/components/ui/icons"

export type ReviewStory = {
  name: string
  source: string
  car: string
  quote: string
  photo: ReviewPhoto
  thumb: ReviewPhoto
}

export default function ReviewStories({ stories }: { stories: ReviewStory[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const story = stories[active]

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + stories.length) % stories.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-8">
      <div role="tablist" aria-label="Customer stories" aria-orientation="vertical" onKeyDown={onKeyDown} className="no-scrollbar grid content-start gap-3 max-lg:gap-2 max-md:-mx-1 max-md:flex max-md:snap-x max-md:overflow-x-auto max-md:p-1 md:max-lg:grid-cols-5">
        {stories.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.name}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`story-tab-${i}`}
              aria-selected={selected}
              aria-controls="story-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex items-center gap-4 rounded-card border-2 p-3 text-left transition-colors max-lg:flex-col max-lg:items-start max-lg:gap-2 max-lg:p-2 max-md:w-[30%] max-md:shrink-0 max-md:snap-start ${
                selected ? "border-navy bg-navy text-white" : "border-line bg-surface hover:border-navy"
              }`}
            >
              <span className="relative size-16 shrink-0 overflow-hidden rounded-lg max-lg:aspect-square max-lg:size-auto max-lg:w-full">
                <Image
                  src={s.thumb.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 64px, (min-width: 768px) 18vw, 30vw"
                  style={{ objectPosition: s.thumb.position }}
                  className="object-cover"
                />
              </span>
              <span className="leading-tight">
                <b className="block">{s.name}</b>
                <span className={`text-sm ${selected ? "text-white/75" : "text-muted"}`}>{s.car}</span>
              </span>
            </button>
          )
        })}
      </div>

      <figure
        role="tabpanel"
        id="story-panel"
        aria-labelledby={`story-tab-${active}`}
        className="relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[20px] bg-navy text-white lg:min-h-[500px]"
      >
        <Image
          key={story.photo.src}
          src={story.photo.src}
          alt={story.photo.alt}
          fill
          sizes="(min-width: 1240px) 700px, (min-width: 1024px) 58vw, 92vw"
          style={{ objectPosition: story.photo.position }}
          className="animate-[fade-in_0.4s_ease-out_both] object-cover opacity-0"
        />
        <span className="absolute left-4 top-4 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-navy">Customer photo</span>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-navy from-30% to-navy/0" />
        <div className="relative p-6 md:p-8">
          <Stars />
          <blockquote className="mt-3 max-w-[34ch] font-display text-[clamp(21px,2.2vw,28px)] leading-snug">
            “{story.quote}”
          </blockquote>
          <figcaption className="mt-3 text-sm">
            <b>{story.name}</b> <span className="text-white/75">{story.source}</span>
          </figcaption>
        </div>
      </figure>
    </div>
  )
}
