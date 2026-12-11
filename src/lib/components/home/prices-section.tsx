import Link from "next/link"
import PriceBoard from "@/lib/components/pricing/price-board"
import { ArrowIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"
import Swoosh from "@/lib/components/ui/swoosh"

export default function PricesSection() {
  return (
    <section aria-labelledby="packages-title" className="band pt-10 md:pt-16">
      <div className="wrap">
        <Reveal>
          <PriceBoard
            heading={
              <div>
                <h2 id="packages-title">
                  Pick your <Swoosh>splash</Swoosh>
                </h2>
                <p className="lead mt-3">Three hand wash packages, priced by the size of your vehicle.</p>
              </div>
            }
          />
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p className="text-muted">Starting prices. Final price depends on the car’s condition.</p>
          <Link href="/services" className="btn btn-outline group">
            See all services and add-ons <ArrowIcon />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
