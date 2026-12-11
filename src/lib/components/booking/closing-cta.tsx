import Link from "next/link"
import { ctas, site } from "@/lib/data/site"
import BookingForm from "./booking-form"
import GiftCertificate from "./gift-certificate"
import { ArrowIcon, PhoneIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"

export default function ClosingCta() {
  return (
    <section id="book" aria-labelledby="closing-title" className="band bg-surface">
      <div className="wrap grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal className="lg:pt-6">
          <h2 id="closing-title" className="text-[clamp(40px,5vw,64px)] leading-[1.02]">
            Ready for a <span className="accent-word">splash?</span>
          </h2>
          <p className="lead mt-5">
            Tell us what you need and we’ll call or text to confirm. Or pull up to the lot at {site.address.street}, open every day from {site.hours.time}.
          </p>
          <a href={site.phone.tel} className="btn btn-outline mt-7">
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
                href={`${ctas.book.href}?service=${encodeURIComponent("Gift certificate")}`}
                className="group mt-1 inline-block py-2 font-bold text-navy underline underline-offset-4 hover:text-brand-blue"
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
