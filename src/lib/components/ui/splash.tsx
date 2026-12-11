type SplashColors = {
  back: string
  // Match it to the area the splash runs into
  front: string
  accent: string
  // Optional stripe along the top of the front wave
  edge?: string
  backOpacity?: number
}

// [x, y, size, lean in degrees (negative flies left), pattern index]. x and y sit on the back wave.
type Burst = [number, number, number, number, number]

type SplashShape = {
  back: string
  front: string
  bursts: Burst[]
  // For flipped use: y moved onto the front wave, the visible edge when upside down
  flippedBursts?: Burst[]
}

// viewBox 0 0 400 110, one per package
const cardShapes: SplashShape[] = [
  {
    back: "M0 110V84C50 74 96 92 150 84S250 70 300 80 370 94 400 86V110Z",
    front: "M0 110V96C60 88 120 104 190 96S320 86 400 98V110Z",
    bursts: [[300, 80, 16, 22, 2]],
  },
  {
    back: "M0 110V58C40 42 80 70 126 60S196 26 236 38 318 74 400 54V110Z",
    front: "M0 110V82C48 94 104 68 160 76S268 98 324 80 380 70 400 76V110Z",
    bursts: [[300, 55, 18, 22, 0], [111, 60, 13, 12, 2]],
  },
  {
    back: "M0 110V46C54 62 100 22 150 32S230 62 282 40 362 14 400 28V110Z",
    front: "M0 110V74C40 62 92 86 150 78S250 52 300 68 370 90 400 76V110Z",
    bursts: [[90, 44, 20, -10, 1], [232, 44, 12, 10, 2], [356, 20, 17, 20, 0]],
  },
]

// Drawn in 0 0 1440 130, shown with 40 units of headroom for the droplets
const wideShapes: SplashShape[] = [
  {
    back: "M0 130V64C110 30 230 92 380 66S620 8 780 34 1030 104 1200 68 1390 22 1440 38V130Z",
    front: "M0 130V96C140 70 300 120 480 96S790 58 950 82 1230 120 1440 84V130Z",
    bursts: [[300, 60, 25, 30, 2], [1336, 42, 24, -8, 0]],
  },
  {
    back: "M0 130V44C150 14 270 88 440 62S660 14 840 44 1110 100 1270 58 1410 30 1440 44V130Z",
    front: "M0 130V88C170 116 340 62 530 82S870 118 1050 90 1300 64 1440 92V130Z",
    bursts: [[132, 44, 24, 26, 2], [1060, 85, 15, 8, 2]],
    flippedBursts: [[132, 96, 24, 26, 2], [1060, 89, 15, 8, 2]],
  },
]

// One droplet, point at (0, 0) and round end up
const TEAR = "M0 0C-.06-.42-.36-.78-.3-1.18A.3 .3 0 0 1 .3-1.14C.32-.8 .1-.4 0 0Z"

// Drops: angle from straight up, gap from the wave, size. Specks: angle, distance, radius.
const patterns = [
  {
    drops: [
      { a: -68, g: 0.5, s: 0.6 },
      { a: -34, g: 0.42, s: 0.95 },
      { a: 22, g: 0.55, s: 0.74 },
      { a: 56, g: 0.78, s: 0.42 },
    ],
    specks: [
      { a: -50, d: 1.8, r: 0.09 },
      { a: 40, d: 1.5, r: 0.06 },
    ],
  },
  {
    drops: [
      { a: -88, g: 0.4, s: 1 },
      { a: 20, g: 0.62, s: 0.7 },
      { a: 62, g: 0.95, s: 0.42 },
    ],
    specks: [
      { a: -92, d: 2.3, r: 0.08 },
      { a: 4, d: 1.8, r: 0.07 },
      { a: 36, d: 1.5, r: 0.05 },
    ],
  },
  {
    drops: [
      { a: -80, g: 0.6, s: 0.42 },
      { a: -34, g: 0.45, s: 0.72 },
      { a: 50, g: 0.66, s: 0.5 },
    ],
    specks: [
      { a: -58, d: 1.9, r: 0.07 },
      { a: 14, d: 1.2, r: 0.06 },
    ],
  },
]

function BurstDrops({ burst: [x, y, k, lean, pattern], fill }: { burst: Burst; fill: string }) {
  const p = patterns[pattern % patterns.length]
  const at = (angle: number, distance: number) => {
    const rad = (angle * Math.PI) / 180
    return [x + Math.sin(rad) * distance * k, y - Math.cos(rad) * distance * k].map((n) => n.toFixed(1))
  }
  return (
    <g fill={fill}>
      {p.drops.map(({ a, g, s }) => {
        const angle = a + lean
        const [tx, ty] = at(angle, g)
        return <path key={a} d={TEAR} transform={`translate(${tx} ${ty}) rotate(${angle}) scale(${(s * k).toFixed(1)})`} />
      })}
      {p.specks.map(({ a, d, r }) => {
        const [cx, cy] = at(a + lean, d)
        return <circle key={a} cx={cx} cy={cy} r={(r * k).toFixed(1)} />
      })}
    </g>
  )
}

type SplashProps = SplashColors & {
  variant: "card" | "wide"
  index?: number
  // Upside down, for the top edge of a section
  flip?: boolean
  className?: string
}

export default function Splash({ variant, index = 0, flip = false, className = "", ...colors }: SplashProps) {
  if (variant === "card") return <CardSplash index={index} className={className} {...colors} />

  const { back, front, accent, edge, backOpacity = 1 } = colors
  const s = wideShapes[index % wideShapes.length]
  const drops = (flip ? (s.flippedBursts ?? s.bursts) : s.bursts).map((burst) => (
    // Flipped back around its base so the drops still point up
    <g key={burst.join()} transform={flip ? `translate(0 ${2 * burst[1]}) scale(1 -1)` : undefined}>
      <BurstDrops burst={burst} fill={accent} />
    </g>
  ))
  return (
    <svg
      aria-hidden="true"
      viewBox="0 -40 1440 170"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none block w-full ${flip ? "-scale-y-100" : ""} ${className}`}
    >
      <path d={s.back} fill={back} fillOpacity={backOpacity} />
      {!flip && drops}
      {edge && <path d={s.front} fill={edge} transform="translate(0 -7)" />}
      <path d={s.front} fill={front} />
      {flip && drops}
    </svg>
  )
}

// The water stretches to fit the card, but each burst is a separate fixed-size SVG so droplets
// never distort
const CARD_HEIGHT = 110

function CardSplash({ index, back, front, accent, className }: SplashColors & { index: number; className: string }) {
  const s = cardShapes[index % cardShapes.length]
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`} style={{ height: CARD_HEIGHT }}>
      <svg viewBox="0 0 400 110" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={s.back} fill={back} />
        <path d={s.front} fill={front} />
      </svg>
      {s.bursts.map((burst) => {
        const [x, y, k] = burst
        return (
          <svg
            key={burst.join()}
            viewBox={`${-2 * k} ${-2 * k} ${4 * k} ${2 * k}`}
            width={4 * k}
            height={2 * k}
            className="absolute -translate-x-1/2 -translate-y-full overflow-visible"
            style={{ left: `${(x / 400) * 100}%`, top: `${(y / 110) * 100}%` }}
          >
            <BurstDrops burst={[0, 0, k, burst[3], burst[4]]} fill={accent} />
          </svg>
        )
      })}
    </div>
  )
}

// Matches the artwork's ratio, with an 84px minimum on phones (the sides are cropped instead)
export const wideSplashHeight = "h-[clamp(84px,11.8vw,236px)]"
