"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={[
        "sticky top-0 z-50 border-b transition-colors",
        "backdrop-blur supports-[backdrop-filter]:bg-background/60",
        scrolled ? "bg-background/95" : "bg-background/80",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Go to home">
            <div className="h-8 w-8 rounded-md bg-primary" aria-hidden="true" />
            <span className="text-lg font-semibold tracking-tight">NexOreHome</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "relative text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-foreground/80 hover:text-foreground",
                  ].join(" ")}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-primary transition-opacity",
                      active ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                  />
                </Link>
              )
            })}
            <Button asChild className="bg-primary text-primary-foreground hover:opacity-90">
              <Link href="/contact">Get Started</Link>
            </Button>
          </nav>

          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border hover:bg-muted"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" className="md:hidden mt-3 flex flex-col gap-2 border-t pt-3" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={[
                  "rounded-md px-2 py-2 text-sm font-medium hover:bg-muted",
                  pathname === item.href ? "text-foreground" : "text-foreground/80",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="bg-primary text-primary-foreground">
              <Link href="/contact" onClick={() => setOpen(false)}>
                Get Started
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
