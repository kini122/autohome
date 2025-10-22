"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

type Item = {
  src: string
  alt: string
  category: "Residential" | "Commercial" | "Villas"
  caption: string
  location: string
  features: string
}

const items: Item[] = [
  {
    src: "/images/gallery/1.jpg",
    alt: "Modern living room with smart lighting",
    category: "Residential",
    caption: "Modern Luxury Home",
    location: "Los Angeles, CA",
    features: "Smart Lighting, Voice Control",
  },
  {
    src: "/images/gallery/2.jpg",
    alt: "Minimalist living room with LED strips",
    category: "Residential",
    caption: "Minimalist Smart Interior",
    location: "Austin, TX",
    features: "Scenes, Energy Monitoring",
  },
  {
    src: "/images/gallery/3.jpg",
    alt: "Luxury living room with panels",
    category: "Residential",
    caption: "Warm Ambient Lighting",
    location: "Denver, CO",
    features: "Adaptive Lighting",
  },
  {
    src: "/images/gallery/4.jpg",
    alt: "Contemporary office with automation panels",
    category: "Commercial",
    caption: "Automated Office",
    location: "New York, NY",
    features: "Curtains, Panel Control",
  },
  {
    src: "/images/gallery/5.jpg",
    alt: "Professional workspace with cream-olive scheme",
    category: "Commercial",
    caption: "Smart Workspace",
    location: "Seattle, WA",
    features: "Scheduling, Zones",
  },
  {
    src: "/images/gallery/6.jpg",
    alt: "Office lobby with automation",
    category: "Commercial",
    caption: "Executive Boardroom",
    location: "Chicago, IL",
    features: "Scenes, Security",
  },
  {
    src: "/images/gallery/7.jpg",
    alt: "Luxury villa exterior with cameras",
    category: "Villas",
    caption: "Villa Security",
    location: "Miami, FL",
    features: "Cameras, Smart Locks",
  },
  {
    src: "/images/gallery/8.jpg",
    alt: "Villa with elegant facade",
    category: "Villas",
    caption: "Elegant Villa",
    location: "Scottsdale, AZ",
    features: "Perimeter Sensors",
  },
  {
    src: "/images/gallery/9.jpg",
    alt: "Villa at twilight with smart locks",
    category: "Villas",
    caption: "Twilight Smart Villa",
    location: "Santa Barbara, CA",
    features: "Locks, Path Lighting",
  },
  {
    src: "/images/gallery/10.jpg",
    alt: "Cozy bedroom with ambient smart lighting",
    category: "Residential",
    caption: "Serene Bedroom Scenes",
    location: "Austin, TX",
    features: "Night modes, Presets",
  },
  {
    src: "/images/gallery/11.jpg",
    alt: "Warm kitchen with smart appliances",
    category: "Residential",
    caption: "Smart Kitchen",
    location: "San Francisco, CA",
    features: "Appliance automation, Scenes",
  },
  {
    src: "/images/gallery/12.jpg",
    alt: "Outdoor patio lit with warm landscape lighting",
    category: "Villas",
    caption: "Outdoor Living",
    location: "Palm Springs, CA",
    features: "Landscape lighting, Irrigation",
  },
  {
    src: "/images/gallery/featured-1.jpg",
    alt: "Project 13 - Palm Gardens luxury villa",
    category: "Residential",
    caption: "Project 13 — Curated",
    location: "Palm Gardens",
    features: "Whole home automation, Lighting",
  },
  {
    src: "/images/gallery/featured-2.jpg",
    alt: "Project 14 - Downtown penthouse",
    category: "Commercial",
    caption: "Project 14 — Curated",
    location: "Downtown",
    features: "Smart kitchen, Entertainment",
  },
  {
    src: "/images/gallery/featured-5.jpg",
    alt: "Project 15 - Urban Core outdoor spaces",
    category: "Outdoor Spaces",
    caption: "Project 15 — Curated",
    location: "Urban Core",
    features: "Outdoor automation, Irrigation",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2F1a871e30e16048b688b775174ccf675b",
    alt: "Project 16 - Palm Gardens residential",
    category: "Residential",
    caption: "Project 16 — Curated",
    location: "Palm Gardens",
    features: "Scenes, Climate",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Ffc2deabe8aef434b9e7b8c1ef16921f0",
    alt: "Project 17 - Downtown commercial space",
    category: "Commercial",
    caption: "Project 17 — Curated",
    location: "Downtown",
    features: "Access control, Automation",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Fbb2a754728f244cf829f938cf68c28f2",
    alt: "Project 18 - Urban Core outdoor",
    category: "Outdoor Spaces",
    caption: "Project 18 — Curated",
    location: "Urban Core",
    features: "Security, Lighting",
  },
]

const filters = ["All", "Residential", "Commercial", "Villas"] as const
type Filter = (typeof filters)[number]

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All")
  const [active, setActive] = useState<Item | null>(null)

  const data = useMemo(() => {
    if (filter === "All") return items
    return items.filter((it) => it.category === filter)
  }, [filter])

  return (
    <div className="mx-auto max-w-7xl px-4 py-20">
      <div className="text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Inspired Installations</h2>
        <p className="mt-3 text-foreground/80">
          Explore residential, commercial, and villa projects in a cohesive cream and olive aesthetic.
        </p>

        {/* Filter buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              }
              aria-pressed={filter === f}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {data.map((it) => (
            <motion.button
              key={it.src}
              className="group overflow-hidden rounded-lg border bg-card text-left"
              onClick={() => setActive(it)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              aria-label={`${it.caption} — ${it.location}. Features: ${it.features}. Click to open lightbox.`}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={it.src || "/placeholder.svg"}
                  alt={it.alt}
                  fill
                  className="object-cover transition-transform group-hover:scale-[1.03]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{it.caption}</h3>
                  <span className="text-xs text-foreground/70">{it.category}</span>
                </div>
                <p className="mt-1 text-sm text-foreground/80">{it.location}</p>
                <p className="mt-1 text-xs text-foreground/70">{it.features}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <div className="relative w-full max-w-4xl rounded-lg bg-card">
              <button
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-background/70 hover:bg-background"
                onClick={() => setActive(null)}
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={active.src || "/placeholder.svg"}
                  alt={active.alt}
                  fill
                  className="rounded-t-lg object-cover"
                  sizes="100vw"
                />
              </div>
              <div className="p-4">
                <h4 className="text-lg font-medium">{active.caption}</h4>
                <p className="text-sm text-foreground/80">
                  {active.location} — {active.features}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
