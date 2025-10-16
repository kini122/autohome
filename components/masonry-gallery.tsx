"use client"

import { ZoomIn, MapPin } from "lucide-react"

type Item = { src: string; alt: string; title: string; location: string; category: string }

export default function MasonryGallery({ items, onOpen }: { items: Item[]; onOpen: (index: number) => void }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
      {items.map((it, idx) => (
        <button
          key={it.src + idx}
          onClick={() => onOpen(idx)}
          className="relative mb-5 w-full overflow-hidden rounded-[12px] focus:outline-none focus-visible:ring-2"
          style={{ backgroundColor: "var(--color-card-dark)" } as any}
          aria-label={`Open ${it.title}`}
        >
          <img
            src={it.src || "/placeholder.svg"}
            alt={it.alt}
            className="w-full h-auto block transition-transform duration-300 ease-in-out will-change-transform"
            loading="lazy"
          />
          <div
            className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.15))" }}
          />
          <div className="absolute bottom-3 left-3 right-3 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="inline-block text-xs px-2 py-1 rounded-full"
                style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
              >
                {it.category}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[20px] font-semibold" style={{ color: "var(--color-cream)" }}>
                  {it.title}
                </p>
                <p className="text-sm flex items-center gap-1" style={{ color: "var(--color-text-gray)" }}>
                  <MapPin size={14} /> {it.location}
                </p>
              </div>
              <ZoomIn style={{ color: "var(--color-cream)" }} />
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
