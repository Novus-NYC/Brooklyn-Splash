// The water wave that finishes every hero and opens the footer.
// "hero": blue wave with an orange spray line, ending in the page background color.
// "footer": orange edge rolling into the navy footer.

type WaveProps = {
  variant: "hero" | "footer"
  className?: string
}

export default function Wave({ variant, className = "" }: WaveProps) {
  if (variant === "footer") {
    return (
      <svg className={`block h-20 w-full ${className}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path className="fill-brand-orange" d="M0 40 C 260 6 520 74 820 38 S 1260 4 1440 30 V90 H0Z" />
        <path className="fill-navy" d="M0 50 C 260 16 520 84 820 48 S 1260 14 1440 40 V90 H0Z" />
      </svg>
    )
  }

  return (
    <svg className={`pointer-events-none absolute inset-x-0 -bottom-px block h-28 w-full ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="fill-brand-blue opacity-60" d="M0 56 C 220 18 420 92 720 56 S 1180 10 1440 46 V120 H0Z" />
      <path className="stroke-brand-orange" d="M0 76 C 260 42 500 108 800 74 S 1240 36 1440 66" fill="none" strokeWidth="5" strokeLinecap="round" />
      <path className="fill-canvas" d="M0 86 C 260 52 500 118 800 84 S 1240 46 1440 76 V120 H0Z" />
    </svg>
  )
}
