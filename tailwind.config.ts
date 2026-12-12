import type { Config } from "tailwindcss"
import { palette } from "./src/lib/theme"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Values live in src/lib/theme.ts so SVG components can share them
      colors: {
        canvas: palette.canvas,
        surface: palette.surface,
        sunk: palette.sunk,
        ink: palette.ink,
        muted: palette.muted,
        line: palette.line,
        error: palette.error,
        brand: {
          blue: palette.blue,
          "blue-soft": palette.blueSoft,
          orange: palette.orange,
          "orange-hover": palette.orangeHover,
          "orange-text": palette.orangeText,
          "orange-light": palette.orangeLight,
          sky: palette.sky,
        },
        navy: {
          DEFAULT: palette.navy,
          line: palette.navyLine,
          text: palette.navyText,
        },
      },
      fontFamily: {
        // The CSS variables are created by next/font in src/app/layout.tsx
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        // Accent words only (hero, a few headings)
        accent: ["var(--font-script)", "cursive"],
      },
      borderRadius: {
        card: "12px",
        btn: "10px",
      },
      // Homepage hero: the hose man rises in, then his spray line draws across
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
        },
        spray: {
          to: { strokeDashoffset: "0" },
        },
        "fade-in": {
          to: { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 0.7s 0.2s ease-out both",
        spray: "spray 1s 0.7s ease-out forwards",
        "fade-in": "fade-in 0.5s 1.5s forwards",
      },
    },
  },
  plugins: [],
}
export default config
