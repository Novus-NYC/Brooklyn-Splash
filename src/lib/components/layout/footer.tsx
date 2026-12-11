import Image from "next/image"
import Link from "next/link"
import { navLinks, site, socials } from "@/lib/data/site"
import { socialIcons } from "@/lib/components/ui/icons"
import { SkylineSilhouette } from "@/lib/components/ui/illustrations"
import Splash, { wideSplashHeight } from "@/lib/components/ui/splash"

const footerLinks = navLinks.filter((link) => link.href !== "/")

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="text-navy-text">
      {/* Keep the padding under a fifth of the splash height so the splash covers the skyline's base.
          The sky turns blue under a closing CTA band, see .footer-sky in globals.css */}
      <div aria-hidden="true" className="footer-sky relative bg-surface pb-[clamp(11px,1.6vw,32px)]">
        <SkylineSilhouette fill="#1E3F86" className="block h-[clamp(120px,14vw,230px)] w-full" />
        <Splash
          variant="wide"
          back="#003CA6"
          front="#0D1B3D"
          accent="#FF7A3D"
          className={`absolute inset-x-0 -bottom-px ${wideSplashHeight}`}
        />
      </div>

      <div className="bubbles bg-navy">
        <div className="wrap">
          <div className="grid gap-9 pt-6 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
            <div>
              <Image {...site.logo} alt={site.name} className="h-24 w-auto" />
              <p className="mt-3 font-accent text-xl text-white">{site.tagline}</p>
              <p className="mt-2 text-sm font-bold text-brand-orange-light">{site.highlights.join(" · ")}</p>
            </div>

            <nav aria-label="Footer">
              <p className="mb-2 text-sm font-bold text-white">Explore</p>
              <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-1">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-11 items-center hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="mb-2 text-sm font-bold text-white">Visit</p>
              <address className="not-italic">
                <a href={site.maps.place} target="_blank" rel="noreferrer" className="inline-block py-2 hover:text-white">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </a>
              </address>
              <p className="py-2">
                {site.hours.days}, {site.hours.time}
              </p>
              <a href={site.phone.tel} className="inline-flex min-h-11 items-center hover:text-white">
                {site.phone.display}
              </a>
            </div>

            <div>
              <p className="mb-3 text-sm font-bold text-white">Follow</p>
              <ul className="grid gap-1.5">
                {socials.map((social) => {
                  const Icon = socialIcons[social.name]
                  return (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex min-h-11 items-center gap-3 hover:text-white"
                      >
                        <span className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-brand-orange group-hover:text-ink">
                          <Icon />
                        </span>
                        {social.name}
                        <span className="sr-only"> {social.handle}</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <div className="mt-11 flex flex-wrap items-center justify-between gap-x-3 border-t border-navy-line pb-6 pt-3 text-sm">
            <span>
              © {year} {site.legalName}
            </span>
            <a href="https://novusnyc.org" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
              Made by Novus
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
