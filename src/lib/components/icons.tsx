// Small inline SVG icons, so the site does not need an icon library.
// They are decorative: the link or button around them provides the label.

import type { SocialName } from "@/lib/site"

type IconProps = {
  className?: string
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={className} width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.3 2.2 1.6 3.7 3.9 3.9v3.1c-1.4.1-2.7-.3-3.9-1.1v6.3c0 3.4-2.5 5.8-5.8 5.8S5 18.6 5 15.4c0-3.4 2.9-5.9 6.3-5.4v3.2c-1.5-.4-3 .6-3 2.2 0 1.3 1 2.4 2.4 2.4 1.5 0 2.5-1 2.5-2.7V3z" />
    </svg>
  )
}

// Lets the footer pick the right icon for each social link in site.ts
export const socialIcons: Record<SocialName, (props: IconProps) => React.JSX.Element> = {
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
}
