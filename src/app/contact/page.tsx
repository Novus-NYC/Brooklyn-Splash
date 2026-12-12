import type { Metadata } from "next"
import Image from "next/image"
import BookingForm, { type Place } from "@/lib/components/booking/booking-form"
import PageHero from "@/lib/components/layout/page-hero"
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"
import { ctas, site } from "@/lib/data/site"

export const metadata: Metadata = {
  title: "Contact & booking",
  description: `Book a hand wash at ${site.address.street}, ${site.address.city}, request the mobile pressure washing van, or ask about gift certificates. Call or text ${site.phone.display}.`,
  alternates: { canonical: "/contact" },
}

// Links elsewhere on the site open the form on the right option, e.g. /contact?mode=van
function startingPlace(mode: string | string[] | undefined): Place {
  return mode === "van" || mode === "gift" ? mode : "lot"
}

const linkClass = "inline-flex min-h-11 items-center font-bold text-navy underline underline-offset-4 hover:text-brand-blue"

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { mode } = await searchParams

  return (
    <>
      <PageHero
        id="contact-title"
        tone="blue"
        next="surface"
        eyebrow="Contact & booking"
        title={
          <>
            Come get <span className="accent-word inline-block text-brand-orange-light">splash!</span>
          </>
        }
        lead="Book a wash at the lot, request the van for mobile pressure washing, or ask about a gift certificate. We’ll call or text to confirm."
        actions={
          <a href={site.phone.tel} className="btn btn-primary">
            <PhoneIcon className="size-5" />
            Call {site.phone.display}
          </a>
        }
        art={
          <div className="relative mx-auto w-full max-w-[520px] pb-8 md:mr-0">
            <div className="relative aspect-[16/10] -rotate-2 overflow-hidden rounded-[20px] ring-[6px] ring-white shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
              <Image
                src="/images/van.jpg"
                alt="The white Brooklyn Splash van, its side reading Come get splash with the business phone number"
                fill
                preload
                sizes="(min-width: 1240px) 500px, (min-width: 768px) 44vw, 92vw"
                className="object-cover object-[40%_center]"
              />
            </div>
            {/* Orange like a button, so it works as one: opens the form on the van option */}
            <a
              href={`${ctas.van.href}#book`}
              className="absolute bottom-0 right-4 rotate-3 rounded-[14px] bg-brand-orange px-4 py-2.5 font-display text-[clamp(18px,2vw,22px)] text-ink shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition hover:rotate-1 hover:bg-brand-orange-hover"
            >
              Or we come to you <ArrowIcon />
            </a>
          </div>
        }
      />

      <section id="book" aria-label="Book a wash" className="band bg-surface pt-8 md:pt-12">
        <div className="wrap grid items-start gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Reveal>
            <BookingForm initialPlace={startingPlace(mode)} headingLevel="h2" />
          </Reveal>

          <Reveal delay={60} className="lg:pt-2">
            <h2 className="text-[26px]">Find the lot</h2>
            <ul className="mt-6 grid gap-5 border-t-[3px] border-navy pt-6 text-lg">
              <li className="flex gap-3">
                <PinIcon className="mt-2.5 size-6 shrink-0 text-brand-orange-text" />
                <a href={site.maps.directions} target="_blank" rel="noreferrer" className={linkClass}>
                  {site.address.street}, {site.address.city}, {site.address.state} {site.address.zip}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ClockIcon className="size-6 shrink-0 text-brand-orange-text" />
                <span>
                  {site.hours.days}, {site.hours.time}
                </span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-2.5 size-6 shrink-0 text-brand-orange-text" />
                <span className="flex flex-wrap gap-x-5">
                  <a href={site.phone.tel} className={linkClass}>
                    Call {site.phone.display}
                  </a>
                  <a href={site.phone.sms} className={linkClass}>
                    Send a text
                  </a>
                </span>
              </li>
            </ul>
            <div className="mt-8 aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-sunk">
              <iframe
                src={site.maps.embed}
                title={`Map of ${site.name} at ${site.address.street}, ${site.address.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
