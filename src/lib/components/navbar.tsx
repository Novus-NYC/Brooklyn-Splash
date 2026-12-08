"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ctas, navLinks, site } from "@/lib/site"
import { MenuIcon } from "./icons"

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  // Pages with a photo hero mark it with data-hero; the navbar sits on top of it
  const [overHero, setOverHero] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDialogElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOverHero(document.querySelector("[data-hero]") !== null)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Solid white bar once content scrolls under it, or on pages without a photo hero
  const solid = scrolled || !overHero

  function openMenu() {
    menuRef.current?.showModal()
    setMenuOpen(true)
  }

  function closeMenu() {
    menuRef.current?.close()
  }

  // Runs however the menu closes (Close button, a link, or the Escape key)
  function handleMenuClose() {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const isCurrent = (href: string) => (pathname === href ? "page" : undefined)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        solid ? "border-line bg-white/95 shadow-sm" : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Brooklyn Splash home"
            width={700}
            height={342}
            className={`h-12 w-auto lg:h-16 ${solid ? "" : "drop-shadow-md"}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-0.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isCurrent(link.href)}
                  className={`relative block rounded-lg px-3.5 py-2.5 font-medium aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3.5 aria-[current=page]:after:bottom-1 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-brand-orange ${
                    solid ? "text-ink" : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={ctas.book.href} className="btn btn-primary min-h-11 px-4 text-sm lg:min-h-12 lg:px-5 lg:text-base">
            {ctas.book.label}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className={`inline-flex h-12 w-12 items-center justify-center rounded-lg lg:hidden ${solid ? "text-ink" : "text-white"}`}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* Mobile menu. A native dialog keeps keyboard focus inside and closes on Escape. */}
      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-label="Menu"
        onClose={handleMenuClose}
        className="m-0 h-full max-h-none w-full max-w-none bg-surface p-0 text-ink"
      >
        <div className="wrap flex min-h-full flex-col py-4">
          <div className="flex h-16 items-center justify-between">
            <Image src="/images/logo.png" alt="" width={700} height={342} className="h-12 w-auto" />
            <button type="button" onClick={closeMenu} className="btn btn-ghost text-ink">
              Close
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="mt-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(link.href)}
                    className="block border-b border-line py-2.5 font-display text-3xl font-extrabold aria-[current=page]:text-brand-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link href={ctas.book.href} onClick={closeMenu} className="btn btn-primary mt-6">
            {ctas.book.label}
          </Link>
          <p className="mt-4 text-muted">
            Call{" "}
            <a href={site.phone.tel} className="font-bold text-brand-blue">
              {site.phone.display}
            </a>
          </p>
        </div>
      </dialog>
    </header>
  )
}
