"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HEADER_NAV_LINKS } from "@/features/landing/data"
import { cn } from "@/lib/utils"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)

  const headerRef = useRef<HTMLElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const mobileNavRef = useRef<HTMLDivElement | null>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    const updateScroll = () => setHasScrolled(window.scrollY > 8)
    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    return () => window.removeEventListener("scroll", updateScroll)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        triggerRef.current?.focus()
      }
      return
    }

    wasOpenRef.current = true

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setMobileMenuOpen(false)
        return
      }

      if (event.key !== "Tab") return

      const container = headerRef.current
      if (!container) return

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const handleOutsidePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        wasOpenRef.current = false
        setMobileMenuOpen(false)
      }
    }

    const firstLink = mobileNavRef.current?.querySelector<HTMLElement>("a[href]")
    firstLink?.focus()

    window.addEventListener("keydown", handleKeyDown)
    document.addEventListener("pointerdown", handleOutsidePointerDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("pointerdown", handleOutsidePointerDown)
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-if-rail">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2.5 rounded-lg px-1 text-[15px] font-medium tracking-[-0.015em] text-if-ink transition-[color] duration-200 ease-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-if-border bg-if-hover">
            <span className="h-2 w-2 rounded-full bg-if-accent" aria-hidden="true" />
          </span>
          <span>IssueForge</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {HEADER_NAV_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium text-if-muted transition-[background-color,color] duration-200 ease-out hover:bg-if-hover hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex h-9 items-center rounded-lg px-3.5 text-sm font-medium text-if-muted transition-[background-color,color] duration-200 ease-out hover:bg-if-hover hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Button
            asChild
            variant="ghost"
            className="h-10 rounded-lg px-3.5 text-sm font-medium text-if-muted shadow-none transition-[background-color,color] duration-200 ease-out hover:bg-if-hover hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
          >
            <Link href="/login">Sign in</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="h-10 rounded-lg border border-if-accent/50 bg-if-accent/15 px-4 text-sm font-medium text-if-ink shadow-none transition-[border-color,background-color,color] duration-200 ease-out hover:border-if-accent hover:bg-if-accent/25 active:bg-if-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
          >
            <Link href="/register">Get started</Link>
          </Button>
        </div>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="landing-mobile-nav"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 min-w-11 items-center justify-center rounded-lg border border-if-border bg-if-surface text-if-ink transition-[border-color,background-color,color] duration-200 ease-out hover:border-if-border-hover hover:bg-if-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5 text-if-ink" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5 text-if-ink" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Persistent 1px border fading cleanly on scroll */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-if-border transition-opacity duration-200 ease-out",
          hasScrolled || mobileMenuOpen ? "opacity-100" : "opacity-60"
        )}
      />

      {mobileMenuOpen && (
        <div
          id="landing-mobile-nav"
          ref={mobileNavRef}
          className="if-menu-enter border-t border-if-border bg-if-rail px-4 py-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {HEADER_NAV_LINKS.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex h-11 w-full items-center rounded-lg px-3 text-sm font-medium text-if-muted transition-[background-color,color] duration-200 ease-out hover:bg-if-hover hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  {item.label}
                </a>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex h-11 w-full items-center rounded-lg px-3 text-sm font-medium text-if-muted transition-[background-color,color] duration-200 ease-out hover:bg-if-hover hover:text-if-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="mt-3 flex flex-col gap-2 border-t border-if-border pt-3">
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex h-11 w-full items-center justify-center rounded-lg border border-if-border bg-if-hover px-4 text-sm font-medium text-if-ink transition-[border-color,background-color] duration-200 ease-out hover:border-if-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              onClick={closeMenu}
              className="flex h-11 w-full items-center justify-center rounded-lg border border-if-accent/50 bg-if-accent/15 px-4 text-sm font-medium text-if-ink transition-[border-color,background-color] duration-200 ease-out hover:border-if-accent hover:bg-if-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-if-accent"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
