// TODO: reviews are copied from Google. Get the owner's OK to publish them, and each
// reviewer's OK to show their photos, before launch.

export type ReviewPhoto = {
  src: string
  alt: string
  // CSS object-position for cropping, e.g. "50% 90%" keeps the bottom of a tall photo
  position?: string
}

export type Review = {
  name: string
  source: string
  text: string
  reply?: string
  photos?: ReviewPhoto[]
  video?: string
  videoPoster?: string
}

export const reviews: Review[] = [
  {
    name: "Maeve K.",
    source: "Google",
    text: "Brooklyn Splash was incredible! John, the owner, was so friendly and kind. My car is old and was filthy, but he shampooed the interior and it looks brand new. He even got all of my dogs’ fur out of the interior, which I thought was impossible. The price is low, especially for the service. I will be going back anytime I need a wash.",
    reply: "Thanks a million. Brooklyn Splash appreciate you.",
    photos: [
      { src: "/images/review-maeve-rear-seat.jpg", alt: "Beige back seat of Maeve’s Toyota sedan, from her review photos" },
      { src: "/images/review-maeve-front-seats.jpg", alt: "Front seats of Maeve’s Toyota sedan, from her review photos" },
      { src: "/images/review-maeve-dashboard.jpg", alt: "Dashboard and steering wheel of Maeve’s Toyota sedan, from her review photos" },
      { src: "/images/review-maeve-exterior.jpg", alt: "Maeve’s dark green Toyota sedan parked on a brownstone street" },
    ],
  },
  {
    name: "Liam L.",
    source: "Local Guide",
    text: "Make my car like brand new! Thank you! The best hand car wash shop in New York City!",
    reply: "Thanks for trusting us. Brooklyn Splash appreciate you.",
    photos: [
      { src: "/images/review-liam-lot.jpg", alt: "Liam’s gray Mazda SUV outside the lot, next to the Brooklyn Splash price banner" },
      { src: "/images/review-liam-drying.jpg", alt: "Crew member hand drying Liam’s gray Mazda SUV at the lot" },
      { src: "/images/review-liam-street.jpg", alt: "Liam’s gray Mazda SUV with its headlights on, parked on the street after the wash" },
    ],
  },
  {
    name: "Boruch N.",
    source: "Local Guide",
    text: "Honest and really hard working guys to get every detail exactly what I needed. And I brought another car which only needed specific parts cleaned so they work with me on the price to do exactly what I need and not just full price for entire vehicle.",
    reply: "Thank you for trusting us. Brooklyn Splash appreciate you.",
    photos: [
      { src: "/images/review-boruch-foam.jpg", alt: "Crew member spraying foam over a white smart car at the lot" },
      { src: "/images/review-boruch-hand-wash.jpg", alt: "Two crew members hand washing a white smart car at the lot" },
      { src: "/images/review-boruch-interior.jpg", alt: "Front seats and carpet of the smart car, from Boruch’s review photos" },
      { src: "/images/review-boruch-cargo.jpg", alt: "Rear cargo carpet of the smart car, from Boruch’s review photos" },
    ],
  },
  {
    name: "Sean C.",
    source: "Local Guide",
    text: "Excellent team, true professionals. Highly efficient. Would recommend this great value hand wash to anyone in the area. Heard they are working on a mobile team. Be on the look-out!!!",
    reply: "Thank a million for trusting in our work 💙🧡 Brooklyn Splash appreciate you.",
    photos: [
      {
        src: "/images/review-sean-lexus.jpg",
        alt: "Sean’s black Lexus coupe gleaming in the sun on a Brooklyn brownstone street after the wash",
        position: "50% 90%",
      },
    ],
  },
  {
    name: "Imtiaz S.",
    source: "Local Guide",
    text: "They take the time to clean the car carefully\n\nI always get my car cleaned here, the service is very good.",
    reply: "🧡💙 Thank you for trusting us.",
    photos: [
      {
        src: "/images/review-imtiaz-rav4.jpg",
        alt: "Imtiaz’s white and black Toyota RAV4 parked on wet pavement beside a brick house after the wash",
        position: "50% 85%",
      },
    ],
  },
  {
    name: "ahmed13",
    source: "Google",
    text: "The best car wash in Brooklyn, they offers excellent service with friendly staff, thorough cleaning, and reasonable prices. Highly recommended for a spotless car wash!",
    reply: "Thank you. Brooklyn Splash appreciate you 💙🧡",
    video: "/videos/review-ahmed.mp4",
    videoPoster: "/videos/review-ahmed-poster.jpg",
  },
  {
    name: "SAT1600",
    source: "Local Guide",
    text: "Amazing attention to detail and great friendly service. Great prices too. I’m definitely coming back.",
    reply: "Thanks for trusting in us. Brooklyn Splash appreciate you.",
  },
  {
    name: "Tanim A.",
    source: "Local Guide",
    text: "Best handwash in Brooklyn.",
    reply: "Appreciate you.",
  },
  {
    name: "Hadia D.",
    source: "Google",
    text: "Absolutely incredible service! I honestly couldn’t believe the difference when I saw my car. It looked and felt brand new. They went above and beyond, paying attention to every little detail, inside and out.",
  },
  {
    name: "Najnin A.",
    source: "Google",
    text: "Best guy. I love his work, 10/10. Also the price is best.",
  },
  {
    name: "Foyez A.",
    source: "Google",
    text: "The service was excellent, the staff was friendly and professional, and my car came out looking spotless. Everything was quick, easy, and well worth it.",
  },
  {
    name: "Bri D.",
    source: "Local Guide",
    text: "This place is great, can’t recommend highly enough. Detail-oriented team who take their work very seriously and go above and beyond. Special shoutout to John and Leo.",
    reply: "Thanks a million. Brooklyn Splash appreciate you.",
  },
  {
    name: "Ingrid M.",
    source: "Translated from Spanish",
    text: "They’re the best! They were so kind, respectful, and professional. They made the car look brand new. They cleaned it like it was their own and left it smelling so good.",
  },
  {
    name: "Taneish S.",
    source: "Google",
    text: "Brooklyn Splash is the Ultimate Splash experience for your car. Their services are phenomenal! They left it shining on the inside and out.",
  },
]

export function getReview(name: string): Review {
  const review = reviews.find((r) => r.name === name)
  if (!review) throw new Error(`No review found for ${name}`)
  return review
}

// Quotes are shown word for word, so the build fails if one drifts from the review text
export function quoteFrom(name: string, quote: string): Review {
  const review = getReview(name)
  if (!review.text.includes(quote)) throw new Error(`Quote for ${name} must match the review text`)
  return review
}
