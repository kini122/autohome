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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        "backdrop-blur-lg supports-[backdrop-filter]:bg-black/40",
        scrolled ? "bg-black/60 shadow-lg shadow-black/20 border-b border-white/10" : "bg-black/40 border-b border-white/5",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 flex-shrink-0" aria-label="Go to home">
            <div className="h-9 w-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center" aria-hidden="true">
              <div className="h-5 w-5 bg-white rounded-sm" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-semibold text-white tracking-tight">NexOreHome</span>
              <span className="text-xs font-light text-white/70">Smart Living</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "relative text-sm font-medium tracking-wide transition-all duration-300",
                    active ? "text-white" : "text-white/75 hover:text-white",
                  ].join(" ")}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -bottom-1 left-1/2 h-0.5 rounded-full bg-white transition-all duration-300 transform -translate-x-1/2",
                      active ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full",
                    ].join(" ")}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              asChild
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-black rounded-full px-6 py-2 transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>

          <button
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" className="md:hidden mt-4 flex flex-col gap-3 pt-4 border-t border-white/10" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={[
                  "rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200",
                  pathname === item.href ? "text-white bg-white/10" : "text-white/75 hover:text-white hover:bg-white/5",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-black rounded-lg px-4 py-2.5 transition-all duration-300 font-medium"
              onClick={() => setOpen(false)}
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
