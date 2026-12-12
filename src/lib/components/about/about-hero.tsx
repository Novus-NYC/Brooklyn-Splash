import Image from "next/image"
import Link from "next/link"
import { ctas, site } from "@/lib/data/site"
import PageHero from "@/lib/components/layout/page-hero"
import { palette } from "@/lib/theme"

const stampText = `${site.name} · Black-owned · Brooklyn · `

// Round sticker badge beside the hero photo
function Stamp({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className={className}>
      <defs>
        <path id="stamp-ring" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0" />
      </defs>
      <circle cx="100" cy="100" r="98" fill={palette.orange} />
      <circle cx="100" cy="100" r="88" fill="none" stroke={palette.navy} strokeWidth="2" />
      <circle cx="100" cy="100" r="54" fill="none" stroke={palette.navy} strokeWidth="2" />
      <text fill={palette.navy} fontSize="14" fontWeight="800" className="font-sans uppercase">
        <textPath href="#stamp-ring" textLength="446" lengthAdjust="spacing">
          {stampText}
        </textPath>
      </text>
      <text x="100" y="94" textAnchor="middle" fill={palette.navy} fontSize="16" fontWeight="800" className="font-sans uppercase" letterSpacing="2">
        Since
      </text>
      <text x="100" y="128" textAnchor="middle" fill={palette.navy} fontSize="38" className="font-display">
        {site.opened.year}
      </text>
    </svg>
  )
}

export default function AboutHero() {
  return (
    <PageHero
      id="about-title"
      tone="blue"
      eyebrow="About us"
      title={
        <>
          Brooklyn-owned, <span className="accent-word inline-block text-brand-orange-light">hands on.</span>
        </>
      }
      lead={`A Black-owned hand car wash and detailing business. We opened in ${site.opened.month} ${site.opened.year} to put customers first and change what people expect from a car wash.`}
      actions={
        <Link href={ctas.book.href} className="btn btn-primary">
          {ctas.book.label}
        </Link>
      }
      art={
        <div className="relative mx-auto w-full max-w-[460px] pb-10 pr-10 md:mr-0">
          <div className="relative aspect-[16/11] rotate-2 overflow-hidden rounded-[20px] ring-[6px] ring-white shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/review-boruch-hand-wash.jpg"
              alt="Two crew members in blue hoodies hand washing a white car at the lot"
              fill
              preload
              sizes="(min-width: 1240px) 420px, (min-width: 768px) 40vw, 82vw"
              className="object-cover object-[30%_center]"
            />
          </div>
          <Stamp className="absolute bottom-0 right-0 w-[clamp(112px,13vw,150px)] -rotate-12 drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]" />
        </div>
      }
    />
  )
}
