import Link from "next/link"
import { ctas } from "@/lib/data/site"
import { ArrowIcon } from "@/lib/components/ui/icons"
import Reveal from "@/lib/components/ui/reveal"

type CtaBandProps = {
  title: string
  text: string
  secondary?: { label: string; href: string }
}

// Short closing call to action for pages that don't end with the booking form.
// Use it as the last section: its blue carries on as the sky behind the footer skyline.
export default function CtaBand({ title, text, secondary }: CtaBandProps) {
  return (
    <section aria-labelledby="cta-band-title" className="cta-band bubbles bg-brand-blue text-white">
      <Reveal className="wrap flex pb-4 pt-[clamp(56px,7vw,104px)] flex-wrap items-center justify-between gap-x-12 gap-y-8">
        <div className="max-w-[40ch]">
          <h2 id="cta-band-title">{title}</h2>
          <p className="mt-4 text-lg text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={ctas.book.href} className="btn btn-primary group">
            {ctas.book.label} <ArrowIcon />
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn btn-ghost hover:bg-white hover:text-brand-blue">
              {secondary.label}
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  )
}
