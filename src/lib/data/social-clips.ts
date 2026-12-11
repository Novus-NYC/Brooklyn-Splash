export type SocialClip = {
  video: string
  poster: string
  // Read by screen readers, not shown
  caption: string
  // Seconds: loops back before an app's end card
  end?: number
}

// TODO: swap in the original files from the owner (these TikTok downloads carry a watermark).
export const socialClips: SocialClip[] = [
  {
    video: "/videos/clip-kia-foam.mp4",
    poster: "/videos/clip-kia-foam-poster.jpg",
    caption: "Foam cannon on a white Kia, then the rinse.",
  },
  {
    video: "/videos/clip-mercedes-lot.mp4",
    poster: "/videos/clip-mercedes-lot-poster.jpg",
    caption: "A silver Mercedes, foamed and rinsed at the Montauk Ave lot.",
  },
  {
    video: "/videos/clip-bmw-sedan.mp4",
    poster: "/videos/clip-bmw-sedan-poster.jpg",
    caption: "A white BMW sedan, from foam bath to glowing interior.",
  },
  {
    video: "/videos/clip-bmw-suv.mp4",
    poster: "/videos/clip-bmw-suv-poster.jpg",
    caption: "A black BMW SUV, inside and out, shining in the sun.",
    end: 29.4,
  },
]
