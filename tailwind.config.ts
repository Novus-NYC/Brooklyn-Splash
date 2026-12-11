import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neutrals
        canvas: "#F2F6FB", // page background, a cool watery white
        surface: "#FFFFFF", // cards and alternate sections
        sunk: "#E6EDF6", // pressed or inset areas
        ink: "#10141A", // primary text
        muted: "#545B67", // secondary text
        line: "#DCE4EF", // borders and dividers
        error: "#B42318",
        // Brand colors, taken from the Brooklyn Splash logo
        brand: {
          blue: "#003CA6", // primary
          "blue-soft": "#EAF0FC",
          orange: "#FC4E00", // sampled from the logo lettering; actions and accents
          "orange-hover": "#FF6A24",
          "orange-text": "#C43D00", // darker logo orange, readable on light backgrounds (5.2:1 on white)
          "orange-light": "#FF7A3D", // lighter logo orange, readable on navy (6.5:1)
        },
        // Footer
        navy: {
          DEFAULT: "#0D1B3D",
          line: "#22325C",
          text: "#BCC6DA",
        },
      },
      fontFamily: {
        // The CSS variables are created by next/font in src/app/layout.tsx
        display: ["var(--font-titan)", "system-ui", "sans-serif"],
        sans: ["var(--font-nunito)", "system-ui", "sans-serif"],
        // Accent words only (hero, a few headings)
        accent: ["var(--font-kaushan)", "cursive"],
      },
      maxWidth: {
        site: "1240px",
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
