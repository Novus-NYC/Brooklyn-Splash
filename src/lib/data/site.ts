export type NavLink = {
  label: string
  href: string
}

export type SocialName = "Instagram" | "TikTok" | "Facebook"

export type SocialLink = {
  name: SocialName
  href: string
  handle: string
}

const address = {
  street: "225 Montauk Ave",
  city: "Brooklyn",
  state: "NY",
  zip: "11208",
}

const rating = {
  score: 4.9,
  reviewCount: 79,
  source: "Google",
}

// TODO: replace with the custom domain once the owner has one.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export const site = {
  name: "Brooklyn Splash",
  logo: { src: "/images/logo.png", width: 640, height: 324 },
  legalName: "Brooklyn Splash LLC",
  tagline: "Get it done the Brooklyn way!",
  description: `Brushless hand car wash and eco-friendly steam detailing at ${address.street}, ${address.city}. Rated ${rating.score} on ${rating.source}.`,
  address,
  rating,
  opened: { month: "April", year: 2023 },
  highlights: ["Brushless", "Eco-friendly", "Black-owned"],
  phone: {
    display: "(917) 657-4535",
    tel: "tel:+19176574535",
    sms: "sms:+19176574535",
  },
  maps: {
    place: "https://www.google.com/maps/search/?api=1&query=Brooklyn+Splash+225+Montauk+Ave+Brooklyn+NY+11208",
    directions: "https://www.google.com/maps/dir/?api=1&destination=225+Montauk+Ave+Brooklyn+NY+11208",
    embed: "https://maps.google.com/maps?q=Brooklyn+Splash,+225+Montauk+Ave,+Brooklyn,+NY+11208&z=16&output=embed",
  },
  // "schema" is the search engine format, which requires 24-hour times
  hours: { days: "Open daily", time: "11 AM to 6 PM", schema: "Mo-Su 11:00-18:00" },
}

export const socials: SocialLink[] = [
  { name: "Instagram", href: "https://www.instagram.com/brooklynsplash718/", handle: "@brooklynsplash718" },
  { name: "TikTok", href: "https://www.tiktok.com/@brooklynsplash.718", handle: "@brooklynsplash.718" },
  { name: "Facebook", href: "https://www.facebook.com/brooklyn.splash.2025", handle: "brooklyn.splash.2025" },
]

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services & prices", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
]

export const ctas = {
  book: { label: "Book a wash", href: "/contact" },
  van: { label: "Request the van", href: "/contact?mode=van" },
  gift: { label: "Ask about gift certificates", href: "/contact?mode=gift" },
} satisfies Record<string, NavLink>
