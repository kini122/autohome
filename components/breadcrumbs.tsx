"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"

export default function Breadcrumbs() {
  const pathname = usePathname()
  const parts = pathname.split("/").filter(Boolean)

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-6 hidden">
      <ol className="flex items-center gap-2 text-sm text-foreground/70">
        <li>
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
        </li>
        {parts.map((p, i) => {
          const href = "/" + parts.slice(0, i + 1).join("/")
          const isLast = i === parts.length - 1
          return (
            <li key={href} className="flex items-center gap-2">
              <span aria-hidden>›</span>
              {isLast ? (
                <span className="text-foreground">{capitalize(p)}</span>
              ) : (
                <Link href={href} className="hover:text-foreground">
                  {capitalize(p)}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
