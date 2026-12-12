import { site } from "@/lib/data/site"
import { palette } from "@/lib/theme"

const BLUE = palette.blue
const NAVY = palette.navy
const ORANGE = palette.orange
const SOFT = palette.blueSoft
const GLASS = "#BFD6F7"
const TIRE = "#1B2130"
const RIM = "#C9CED8"
// Shared scene: the lot and van illustrations sit side by side, so they share one sky, ground and shadow
const SCENE_GROUND = 290
const GROUND = "#D5DBE4"
const CURB = "#B7C3D6"
const SHADOW = "#BFD6F7"

function Ground() {
  return (
    <g>
      <rect y={SCENE_GROUND} width="640" height={360 - SCENE_GROUND} fill={GROUND} />
      <rect y={SCENE_GROUND - 4} width="640" height="6" fill={CURB} />
    </g>
  )
}

type IllustrationProps = {
  className?: string
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 8} fill={NAVY} />
      <circle cx={cx} cy={cy} r={r} fill={TIRE} />
      <circle cx={cx} cy={cy} r={r * 0.5} fill={RIM} />
      <circle cx={cx} cy={cy} r={r * 0.16} fill={NAVY} />
    </g>
  )
}

// Soap bubbles: [x, y, radius]
function Foam({ bubbles }: { bubbles: [number, number, number][] }) {
  return (
    <g fill={palette.surface} stroke={palette.sky} strokeWidth="2">
      {bubbles.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
    </g>
  )
}

// Drawn in a 640 x 280 box
function Van() {
  return (
    <g>
      <path
        d="M40 230 V70 Q40 50 60 50 H470 Q492 50 503 66 L548 132 Q556 144 572 148 L590 152 Q606 156 606 172 V222 Q606 236 592 236 H54 Q40 236 40 222Z"
        fill={palette.surface}
        stroke={NAVY}
        strokeWidth="4"
      />
      <path d="M42 206 H604 V222 Q604 234 592 234 H54 Q42 234 42 222Z" fill="#3B4252" />
      <path d="M470 72 H498 L540 130 H470Z" fill={GLASS} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
      <path d="M462 58 V206" stroke={NAVY} strokeWidth="2.5" />
      <path d="M476 150 H500" stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
      <rect x="530" y="112" width="12" height="24" rx="3" fill={NAVY} />
      <rect x="592" y="162" width="12" height="12" rx="3" fill="#FFD37A" />
      <ellipse cx="146" cy="108" rx="96" ry="52" fill={BLUE} />
      <circle cx="70" cy="150" r="9" fill={BLUE} />
      <circle cx="226" cy="146" r="7" fill={BLUE} />
      <circle cx="196" cy="164" r="5" fill={BLUE} />
      <image href={site.logo.src} x="62" y="66" width="168" height="85" />
      <circle cx="80" cy="186" r="10" fill={ORANGE} />
      <text x="98" y="195" fontFamily="var(--font-display), sans-serif" fontSize="26" fill={NAVY}>
        917-657-4535
      </text>
      <text fontFamily="var(--font-script), sans-serif" fontSize="34" fill={ORANGE}>
        <tspan x="272" y="110">Come get</tspan>
        <tspan x="300" y="154">splash!</tspan>
      </text>
      <Wheel cx={150} cy={236} r={30} />
      <Wheel cx={500} cy={236} r={30} />
    </g>
  )
}

export function VanStreetIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 640 360" className={className} role="img" aria-label="Illustration of the white Brooklyn Splash van parked in front of Brooklyn row houses">
      <rect width="640" height="360" fill={SOFT} />
      <g fill={palette.surface} opacity="0.9">
        <ellipse cx="350" cy="26" rx="40" ry="10" />
        <ellipse cx="372" cy="18" rx="22" ry="10" />
      </g>
      <g fill="#C9D6EE">
        <rect x="0" y="70" width="150" height="230" />
        <rect x="160" y="40" width="170" height="260" />
        <rect x="340" y="90" width="140" height="210" />
        <rect x="490" y="55" width="150" height="245" />
      </g>
      <g fill={palette.surface} opacity="0.7">
        {[20, 70, 180, 230, 280, 360, 410, 510, 560].map((x) => (
          <g key={x}>
            <rect x={x} y="110" width="30" height="40" rx="3" />
            <rect x={x} y="170" width="30" height="40" rx="3" />
          </g>
        ))}
      </g>
      <Ground />
      <ellipse cx="330" cy="334" rx="250" ry="12" fill={SHADOW} />
      <g transform="translate(28 88) scale(0.9)">
        <Van />
      </g>
    </svg>
  )
}

const brickRows = Array.from({ length: 12 }, (_, i) => i)

export function LotIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 640 360" className={className} role="img" aria-label="Illustration of a car covered in foam at the Brooklyn Splash lot, under the Brooklyn Splash sign, with an orange bucket and a traffic cone">
      <rect width="640" height={SCENE_GROUND} fill={SOFT} />
      <g stroke="#D6E1F3" strokeWidth="2">
        {brickRows.map((row) => (
          <g key={row}>
            <path d={`M0 ${row * 24 + 24} H640`} />
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} d={`M${i * 48 + (row % 2) * 24} ${row * 24} V${row * 24 + 24}`} />
            ))}
          </g>
        ))}
      </g>
      <rect x="36" y="28" width="236" height="128" rx="6" fill={palette.surface} stroke={ORANGE} strokeWidth="5" />
      <image href={site.logo.src} x="52" y="38" width="204" height="103" />
      <Ground />
      <ellipse cx="330" cy="336" rx="230" ry="12" fill={SHADOW} />
      <path d="M48 322 L66 250 H78 L96 322Z" fill={ORANGE} />
      <path d="M58 284 H86 L89 298 H55Z" fill={palette.surface} />
      <rect x="38" y="318" width="68" height="10" rx="3" fill={ORANGE} />
      <g transform="translate(46 64)">
        <path
          d="M110 236 Q104 236 104 226 V196 Q104 180 120 176 L190 166 L250 120 Q262 110 280 110 H400 Q418 110 430 122 L478 168 L540 178 Q560 182 560 200 V226 Q560 236 550 236Z"
          fill={BLUE}
          stroke={NAVY}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M262 126 H336 V168 H218Z" fill={GLASS} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
        <path d="M348 126 H404 Q414 126 422 134 L452 168 H348Z" fill={GLASS} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
        <path d="M342 120 V226" stroke={NAVY} strokeWidth="2.5" />
        <rect x="540" y="188" width="18" height="10" rx="3" fill="#FFD37A" />
        <Wheel cx={200} cy={236} r={26} />
        <Wheel cx={460} cy={236} r={26} />
        <Foam
          bubbles={[
            [262, 112, 12], [284, 104, 15], [310, 106, 12], [334, 100, 16], [360, 104, 13], [384, 102, 15], [408, 110, 12],
            [118, 174, 10], [140, 168, 13], [166, 166, 11], [486, 170, 11], [508, 172, 14], [534, 178, 11],
            [230, 190, 8], [292, 196, 9], [404, 190, 10], [520, 204, 7],
          ]}
        />
      </g>
      <path d="M590 270 H636 L630 326 H596Z" fill={ORANGE} />
      <path d="M592 272 Q613 244 634 272" fill="none" stroke={NAVY} strokeWidth="3" />
      <Foam bubbles={[[600, 266, 7], [614, 262, 9], [628, 266, 6]]} />
    </svg>
  )
}

// Rooftops for the skyline: [x, width, height above the ground line]
const backRooftops: [number, number, number][] = [
  [0, 70, 96], [64, 52, 126], [112, 80, 84], [186, 46, 140], [228, 90, 104], [312, 60, 150], [366, 84, 92],
  [444, 54, 132], [492, 96, 110], [584, 50, 146], [628, 88, 96], [710, 70, 118],
]
const frontRooftops: [number, number, number][] = [
  [0, 96, 58], [92, 64, 74], [150, 110, 48], [254, 72, 82], [322, 120, 56], [436, 66, 70], [498, 104, 50],
  [596, 80, 64], [670, 100, 44],
]

// backOpacity sets the far rooftops and the bridge deck shading: lower it on light skies
export function SkylineSilhouette({
  className,
  fill = NAVY,
  backOpacity = 0.35,
}: IllustrationProps & { fill?: string; backOpacity?: number }) {
  const ground = 150
  const towers = [900, 1270]
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" className={className}>
      <g fill={fill} opacity={backOpacity}>
        {backRooftops.map(([x, w, h]) => (
          <rect key={x} x={x} y={ground - h} width={w} height={h} />
        ))}
      </g>
      <g fill={fill}>
        {frontRooftops.map(([x, w, h]) => (
          <rect key={x} x={x} y={ground - h} width={w} height={h} />
        ))}
        {[[200, 102], [530, 100]].map(([x, top]) => (
          <g key={x}>
            <path d={`M${x} ${top} L${x + 14} ${top - 12} L${x + 28} ${top}Z`} />
            <rect x={x + 2} y={top} width="24" height="20" rx="2" />
            <path d={`M${x + 5} ${top + 20} V${top + 32} M${x + 23} ${top + 20} V${top + 32}`} stroke={fill} strokeWidth="3" />
          </g>
        ))}
        <rect x="760" y="116" width="680" height="9" />
        {towers.map((x) => (
          <path
            key={x}
            fillRule="evenodd"
            d={`M${x - 26} ${ground} V34 L${x - 20} 22 H${x + 20} L${x + 26} 34 V${ground}Z
                M${x - 17} 92 V58 Q${x - 10} 44 ${x - 3} 58 V92Z M${x + 3} 92 V58 Q${x + 10} 44 ${x + 17} 58 V92Z`}
          />
        ))}
      </g>
      <g fill="none" stroke={fill} strokeLinecap="round">
        <path strokeWidth="3.5" d={`M770 118 Q 850 70 ${towers[0] - 20} 26`} />
        <path strokeWidth="3.5" d={`M${towers[0] + 20} 26 Q 1085 128 ${towers[1] - 20} 26`} />
        <path strokeWidth="3.5" d={`M${towers[1] + 20} 26 Q 1360 70 1440 106`} />
        <g strokeWidth="1.5" opacity="0.8">
          {[-120, -90, -60, 60, 90, 120].flatMap((dx) =>
            towers.map((x) => <path key={`${x}${dx}`} d={`M${x + (dx > 0 ? 18 : -18)} 30 L${x + dx} 116`} />),
          )}
        </g>
      </g>
      <rect x="760" y="125" width="680" height={ground - 125} fill={fill} opacity={backOpacity + 0.1} />
      <rect y={ground} width="1440" height="20" fill={fill} />
    </svg>
  )
}
