type SwooshProps = {
  children: React.ReactNode
  className?: string
}

// Brush stroke under one heading word. Use sparingly. Draws itself in inside a <Reveal>.
export default function Swoosh({ children, className = "" }: SwooshProps) {
  return (
    <span className={`relative inline-block whitespace-nowrap ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 24"
        preserveAspectRatio="none"
        className="swoosh absolute -bottom-[0.2em] left-[-2%] h-[0.3em] w-[104%] overflow-visible text-brand-orange"
      >
        <path pathLength={1} d="M4 16 C 60 6 130 3 196 9" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        <path pathLength={1} d="M30 21 C 80 14 130 13 170 15" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      </svg>
    </span>
  )
}
