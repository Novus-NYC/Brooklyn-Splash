import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neutrals
        canvas: "#F4F5F7", // page background
        surface: "#FFFFFF", // cards and alternate sections
        sunk: "#ECEEF1", // pressed or inset areas
        ink: "#10141A", // primary text
        muted: "#545B67", // secondary text
        line: "#E1E4E9", // borders and dividers
        error: "#B42318",
        // Brand colors, taken from the Brooklyn Splash logo
        brand: {
          blue: "#003CA6", // primary
          "blue-soft": "#EAF0FC",
          orange: "#F57C14", // actions and accents
          "orange-hover": "#FF8E2E",
          "orange-text": "#BF5608", // orange that is readable on light backgrounds
          "orange-light": "#FFA552", // orange that is readable on dark backgrounds
          "orange-soft": "#FFF1E4",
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
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-yellowtail)", "cursive"],
      },
      maxWidth: {
        site: "1240px",
      },
      borderRadius: {
        card: "12px",
        btn: "10px",
      },
    },
  },
  plugins: [],
}
export default config
