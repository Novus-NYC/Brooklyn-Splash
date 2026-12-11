import type { Metadata } from "next"
import { Kaushan_Script, Nunito, Titan_One } from "next/font/google"
import "./globals.css"
import Footer from "@/lib/components/layout/footer"
import Navbar from "@/lib/components/layout/navbar"
import { site, siteUrl, socials } from "@/lib/data/site"

const titanOne = Titan_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-titan",
  display: "swap",
})

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
})

const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-kaushan",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Hand car wash in Brooklyn`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
}

// schema.org data for search engines
const businessData = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: site.name,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/images/crew-foam.jpg`,
  logo: `${siteUrl}${site.logo.src}`,
  telephone: site.phone.tel.replace("tel:", ""),
  openingHours: site.hours.schema,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.score,
    reviewCount: site.rating.reviewCount,
  },
  sameAs: socials.map((social) => social.href),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${titanOne.variable} ${nunito.variable} ${kaushan.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          // Escaping "<" means the data can never close the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="btn btn-primary absolute -top-20 left-2 z-50 focus:top-2">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
