import Image from "next/image"
import Link from "next/link"
import { ctas, navLinks, site, socials } from "@/lib/site"
import { socialIcons } from "./icons"
import Wave from "./wave"

// Footer links: every page except Home
const footerLinks = navLinks.filter((link) => link.href !== "/")

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="text-navy-text">
      <Wave variant="footer" />

      <div className="bg-navy pb-7">
        <div className="wrap">
          {/* The van: the mobile side of the business */}
          <div className="grid items-center gap-10 border-b border-navy-line pb-12 pt-6 md:grid-cols-2 md:gap-14">
            <div>
              <h2 className="text-white">
                Spot the van? <span className="script text-brand-orange-light">Come get splash!</span>
              </h2>
              <p className="mb-5 mt-3 max-w-[46ch]">
                The Brooklyn Splash van does mobile pressure washing for fleets, buses, machinery, fences, concrete and
                property all over the city.
              </p>
              <Link href={ctas.van.href} className="btn btn-primary">
                {ctas.van.label}
              </Link>
            </div>
            <div className="relative aspect-[2/1] overflow-hidden rounded-card border-4 border-white shadow-2xl md:rotate-1">
              <Image
                src="/images/van-wide.jpg"
                alt="The white Brooklyn Splash van with its logo, phone number and Come get splash lettering"
                fill
                sizes="(min-width: 1240px) 600px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid gap-9 pt-11 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Image src="/images/logo.png" alt={site.name} width={700} height={342} className="h-20 w-auto" />
              <p className="mt-3 italic text-white">{site.tagline}</p>
              <p className="mt-3 inline-block rounded-md border-[1.5px] border-brand-orange px-3.5 py-1.5 text-sm font-bold text-brand-orange-light">
                {site.highlights.join(" · ")}
              </p>
            </div>

            <nav aria-label="Footer">
              <h2 className="mb-3 font-sans text-sm font-bold tracking-normal text-white">Explore</h2>
              <ul className="flex flex-col gap-1">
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
              <h2 className="mb-3 font-sans text-sm font-bold tracking-normal text-white">Visit and follow</h2>
              <address className="not-italic">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </address>
              <ul className="mt-2 flex flex-col gap-1">
                <li>
                  <a href={site.phone.tel} className="inline-flex min-h-11 items-center hover:text-white">
                    {site.phone.display}
                  </a>
                </li>
                {socials.map((social) => {
                  const Icon = socialIcons[social.name]
                  return (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2.5 hover:text-white"
                      >
                        <Icon className="flex-none" />
                        {social.name}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <div className="mt-11 flex flex-wrap justify-between gap-3 border-t border-navy-line pt-5 text-sm">
            <span>
              © {year} {site.legalName}
            </span>
            <a href="https://novusnyc.org" target="_blank" rel="noreferrer" className="hover:text-white">
              Made by Novus
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
