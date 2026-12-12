"use client"

import Image from "next/image"
import { useState } from "react"
import type { Review } from "@/lib/data/reviews"
import ClipPlayer from "@/lib/components/ui/clip-player"
import { Stars } from "@/lib/components/ui/icons"
import { cardStyles } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Phones show this many until "Show all" is pressed, so the page isn't one endless stack
const MOBILE_LIMIT = 5

function ReviewCard({ review }: { review: Review }) {
  const photos = review.photos?.slice(0, 3) ?? []
  return (
    <article className={cn(cardStyles(), "overflow-hidden")}>
      {review.video && review.videoPoster && (
        <div className="p-2 pb-0">
          <ClipPlayer video={review.video} poster={review.videoPoster} caption={`Video from ${review.name}’s review`} />
        </div>
      )}
      {photos.length > 0 && (
        <div className={`grid gap-1 p-2 pb-0 ${photos.length > 1 ? "grid-cols-[2fr_1fr]" : ""}`}>
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden rounded-xl ${
                i === 0 ? (photos.length > 1 ? "row-span-2 aspect-[4/5]" : "aspect-[4/3]") : ""
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 260px, (min-width: 768px) 30vw, 60vw" : "(min-width: 1024px) 130px, 30vw"}
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>
          ))}
        </div>
      )}
      <div className="p-6">
        <Stars />
        <blockquote className="mt-3 grid gap-3 text-[17px] leading-relaxed">
          {review.text.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </blockquote>
        <p className="mt-4 text-sm">
          <b>{review.name}</b> <span className="text-muted">{review.source}</span>
        </p>
        {review.reply && (
          <div className="mt-4 rounded-xl rounded-tl-sm bg-navy px-4 py-3 text-white">
            <p className="text-sm font-bold text-brand-sky">Reply from the owner</p>
            <p className="mt-1 font-bold">{review.reply}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default function ReviewWall({ reviews }: { reviews: Review[] }) {
  const [showAll, setShowAll] = useState(false)

  return (
    <div>
      <ul className="gap-5 md:columns-2 lg:columns-3">
        {reviews.map((review, i) => (
          <li
            key={review.name}
            className={`mb-5 break-inside-avoid ${!showAll && i >= MOBILE_LIMIT ? "max-md:hidden" : ""}`}
          >
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
      {!showAll && reviews.length > MOBILE_LIMIT && (
        <button type="button" onClick={() => setShowAll(true)} className="btn btn-outline mt-2 w-full md:hidden">
          Show all {reviews.length} reviews
        </button>
      )}
    </div>
  )
}
