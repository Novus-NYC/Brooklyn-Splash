// Business details for Brooklyn Splash, kept in one place.
// Every value here comes from the approved design reference.
// Change a detail here and it updates everywhere it is used.

export type NavLink = {
  label: string
  href: string
}

export type SocialName = "Instagram" | "TikTok"

export type SocialLink = {
  name: SocialName
  href: string
}

const address = {
  street: "225 Montauk Ave",
  city: "Brooklyn",
  state: "NY",
  zip: "11208",
}

const rating = {
  score: 4.9,
  reviewCount: 78,
  source: "Google",
}

export const site = {
  name: "Brooklyn Splash",
  legalName: "Brooklyn Splash LLC",
  tagline: "Get it done the Brooklyn way!",
  description: `Brushless hand car wash and eco-friendly steam detailing at ${address.street}, ${address.city}. Rated ${rating.score} on ${rating.source}.`,
  address,
  rating,
  opened: "April 2023",
  highlights: ["Brushless", "Eco-friendly", "Black-owned"],
  phone: {
    display: "(917) 657-4535",
    tel: "tel:+19176574535",
    sms: "sms:+19176574535",
  },
  maps: {
    place:
      "https://www.google.com/maps/search/?api=1&query=Brooklyn+Splash+225+Montauk+Ave+Brooklyn+NY+11208",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=225+Montauk+Ave+Brooklyn+NY+11208",
  },
  // TODO: opening hours not confirmed with the owner yet. Pages hide hours while this is null.
  hours: null as string | null,
}

// TODO: add Facebook once the owner provides the real page URL.
export const socials: SocialLink[] = [
  { name: "Instagram", href: "https://www.instagram.com/brooklynsplash718/" },
  { name: "TikTok", href: "https://www.tiktok.com/@brooklynsplash.718" },
]

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services & prices", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
]

// The main calls to action, reused in the navbar, heroes and footer
export const ctas = {
  book: { label: "Book a wash", href: "/contact" },
  van: { label: "Request the van", href: "/contact?mode=mobile" },
} satisfies Record<string, NavLink>
