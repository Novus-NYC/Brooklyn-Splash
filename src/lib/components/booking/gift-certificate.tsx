import Image from "next/image"
import { site } from "@/lib/data/site"

export default function GiftCertificate() {
  return (
    <div className="flex w-28 flex-none overflow-hidden rounded-card bg-ink text-white" aria-hidden="true">
      <span className="rotate-180 border-r border-white/20 px-1.5 py-2.5 font-display text-[10px] font-extrabold tracking-[3px] [writing-mode:vertical-rl]">
        GIFT
      </span>
      <div className="flex flex-1 items-center p-2.5">
        <Image {...site.logo} alt="" className="h-auto w-full" />
      </div>
    </div>
  )
}
