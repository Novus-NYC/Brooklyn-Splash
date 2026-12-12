import { cn } from "@/lib/utils"

type CardOptions = {
  // Hover lift only for cards that are links or buttons: a card you can't click should not react to the pointer
  interactive?: boolean
  // "navy" is for the one card in a group that should stand out, like the most popular package
  tone?: "light" | "navy"
  // A firmer edge and lift for light cards that sit on a white section, like the price cards
  raised?: boolean
}

const tones = {
  light: "border-slate-200/80 bg-white shadow-sm",
  raised: "border-slate-300 bg-white shadow-md",
  navy: "border-navy bg-navy text-white shadow-sm",
}

// One card shape for the whole site. Apply it to whatever element the card is (article, form, div).
export function cardStyles({ interactive = false, tone = "light", raised = false }: CardOptions = {}) {
  const look = tone === "light" && raised ? tones.raised : tones[tone]
  return cn("rounded-2xl border", look, interactive && "transition-all duration-200 hover:shadow-md")
}
