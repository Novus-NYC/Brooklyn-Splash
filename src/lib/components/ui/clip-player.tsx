"use client"

import { useRef, useState } from "react"

type ClipPlayerProps = {
  video: string
  poster: string
  caption: string
  end?: number
}

// Always muted: the posts use music licensed for the social apps, not for this site
export default function ClipPlayer({ video, poster, caption, end }: ClipPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  function toggle() {
    const el = ref.current
    if (!el) return
    if (el.paused) el.play().catch(() => setPlaying(false))
    else el.pause()
  }

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[18px] bg-ink">
      <video
        ref={ref}
        src={video}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          if (end && e.currentTarget.currentTime >= end) e.currentTarget.currentTime = 0
        }}
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={`Play video: ${caption}`}
        className="group absolute inset-0 grid place-items-center focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
      >
        <span
          aria-hidden="true"
          className={`grid size-14 place-items-center rounded-full bg-brand-orange text-ink shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-opacity duration-300 group-hover:bg-brand-orange-hover ${
            playing ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" : ""
          }`}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-7" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor">
              <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
            </svg>
          )}
        </span>
      </button>
    </div>
  )
}
