import type { Metadata } from "next"
import { Archivo, DM_Sans, Yellowtail } from "next/font/google"
import "./globals.css"
import Navbar from "@/lib/components/navbar"
import Footer from "@/lib/components/footer"
import { site } from "@/lib/site"

// Fonts are downloaded at build time and served from this site (no Google request in the browser)
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
})

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
})

// Defaults for every page. Each page sets its own title, and the template adds "| Brooklyn Splash".
// TODO: add metadataBase and an Open Graph image once the production domain is known.
export const metadata: Metadata = {
  title: {
    default: `${site.name} | Hand car wash in Brooklyn`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable} ${yellowtail.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="btn btn-primary absolute -top-20 left-2 z-50 focus:top-2">
          Skip to content
        </a>
        <Navbar />
        {/* No width limit here: each section sets its own width so photo heroes can run edge to edge */}
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
