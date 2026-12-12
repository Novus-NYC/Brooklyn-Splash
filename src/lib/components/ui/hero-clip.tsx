"use client"

import { useEffect, useRef, useState } from "react"

type HeroClipProps = {
  video: string
  poster: string
  // Read by screen readers
  label: string
  // Seconds: loop this opening stretch only
  end?: number
  className?: string
}

// Muted looping clip with a pause button. Stays on the poster when reduced motion is on.
export default function HeroClip({ video, poster, label, end, className }: HeroClipProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    el.play().catch(() => setPlaying(false))
  }, [])

  function toggle() {
    const el = ref.current
    if (!el) return
    if (el.paused) el.play().catch(() => setPlaying(false))
    else el.pause()
  }

  return (
    <div className={`relative bg-ink ${className ?? ""}`}>
      <video
        ref={ref}
        src={video}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          if (end && e.currentTarget.currentTime >= end) e.currentTarget.currentTime = 0
        }}
        className="size-full object-cover object-top"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-white text-navy shadow-md hover:bg-brand-blue-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {playing ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
          </svg>
        )}
      </button>
    </div>
  )
}
