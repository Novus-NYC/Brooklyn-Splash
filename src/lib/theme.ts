// The site palette: one source for Tailwind (tailwind.config.ts) and for SVG colors in components.
// In class names use the Tailwind tokens (bg-canvas, text-brand-blue); in SVG props import from here.
export const palette = {
  // Neutrals
  canvas: "#F8FAFC", // alternate section tint (slate-50)
  surface: "#FFFFFF", // page background and cards
  sunk: "#F1F5F9", // pressed or inset areas
  ink: "#0F172A", // headings and primary text (slate-900)
  muted: "#475569", // body and secondary text (slate-600)
  line: "#E2E8F0", // borders and dividers (slate-200)
  error: "#B42318",
  // Brand colors, taken from the Brooklyn Splash logo
  blue: "#003CA6", // primary
  blueSoft: "#EAF0FC",
  orange: "#FC4E00", // sampled from the logo lettering; primary CTAs, active indicators and small badges only
  orangeHover: "#FF6A24",
  orangeText: "#C43D00", // darker logo orange, readable on light backgrounds (5.2:1 on white)
  orangeLight: "#FF7A3D", // lighter logo orange, readable on navy (6.5:1)
  sky: "#9CC8FF", // the spray color; accent words and icons on dark backgrounds
  // Dark sections and the footer
  navy: "#0F172A",
  navyLine: "#1E293B",
  navyText: "#CBD5E1",
} as const
