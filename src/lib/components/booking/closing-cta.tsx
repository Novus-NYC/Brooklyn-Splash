import Link from "next/link"
import { ctas, site } from "@/lib/data/site"
import BookingForm from "./booking-form"
import GiftCertificate from "./gift-certificate"
import { ArrowIcon, PhoneIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"

const bookingSteps = [
  { title: "Pick your wash", text: "The lot, the mobile van or a gift certificate." },
  { title: "Send it as a text", text: "The form fills in a text message to us. You press send." },
  { title: "We confirm", text: "We call or text you back to set a time." },
]

export default function ClosingCta() {
  return (
    <section id="book" aria-labelledby="closing-title" className="band bg-surface">
      <div className="wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal className="lg:pt-6">
          <h2 id="closing-title" className="text-[clamp(40px,5vw,64px)] leading-[1.02]">
            Ready for a <span className="accent-word">splash?</span>
          </h2>
          <p className="lead mt-5">
            Tell us what you need and we’ll call or text to confirm. Or just pull up to the lot.
          </p>
          {/* Mirrors what the form does: it opens a text message, then the crew confirms */}
          <h3 className="mt-9 text-[19px]">How booking works</h3>
          <ol className="mt-4 grid gap-4">
            {bookingSteps.map(({ title, text }, i) => (
              <li key={title} className="flex gap-4">
                <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-navy font-display text-white">
                  {i + 1}
                </span>
                <p className="pt-1 leading-snug">
                  <b className="block">{title}</b>
                  <span className="text-muted">{text}</span>
                </p>
              </li>
            ))}
          </ol>

          <a href={site.phone.tel} className="btn btn-outline mt-8">
            <PhoneIcon className="size-5" />
            Call {site.phone.display}
          </a>

          <div className="mt-12 flex items-center gap-5 border-t border-line pt-8">
            <GiftCertificate />
            <div>
              <h3 className="text-[19px]">Gift a splash</h3>
              {/* TODO: add gift certificate amounts once confirmed with the owner. */}
              <p className="mt-1 text-muted">Gift certificates work for any package at the lot.</p>
              <Link
                href={ctas.gift.href}
                className="group mt-1 inline-block py-2.5 font-bold text-navy underline underline-offset-4 hover:text-brand-blue"
              >
                Ask about gift{" "}
                <span className="whitespace-nowrap">
                  certificates <ArrowIcon />
                </span>
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  )
}
