"use client"

"use client"
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react"

type Slide = {
  title: string
  location: string
  category: string
  features: string[]
  image: string
}

const slides: Slide[] = [
  {
    title: "Luxury Villa - Palm Gardens",
    location: "Palm Gardens",
    category: "Luxury Villas",
    features: ["Whole home automation", "Voice control", "Climate zones", "Security integration"],
    image: "/images/gallery/featured-1.jpg",
  },
  {
    title: "Contemporary Penthouse - Downtown",
    location: "Downtown",
    category: "Residential",
    features: ["Smart kitchen", "Automated curtains", "Entertainment system", "Energy management"],
    image: "/images/gallery/featured-2.jpg",
  },
  {
    title: "Executive Office - Tech Hub",
    location: "Tech Hub",
    category: "Commercial",
    features: ["Meeting room automation", "Lighting scenes", "Climate control", "Access management"],
    image: "/images/gallery/featured-3.jpg",
  },
  {
    title: "Boutique Hotel Suite",
    location: "City Center",
    category: "Commercial",
    features: ["Guest experience", "Mood lighting", "Personalized climate", "Voice assistants"],
    image: "/images/gallery/featured-4.jpg",
  },
  {
    title: "Smart Farmhouse",
    location: "Palm Valley",
    category: "Outdoor Spaces",
    features: ["Outdoor automation", "Security cameras", "Smart irrigation", "HVAC zoning"],
    image: "/images/gallery/featured-5.jpg",
  },
  {
    title: "Urban Loft Transformation",
    location: "Urban Core",
    category: "Retrofit Projects",
    features: ["Wireless retrofit", "App control", "Smart locks", "Track lighting"],
    image: "/images/gallery/featured-6.jpg",
  },
]

export default function FeaturedCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    if (paused) return
    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [paused])

  return (
    <div
      className="relative overflow-hidden rounded-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="relative w-full" style={{ aspectRatio: "21 / 9" }}>
        {slides.map((s, i) => (
          <div
            key={s.title}
            className="absolute inset-0 transition-opacity duration-700 ease-in-out"
            style={{ opacity: i === index ? 1 : 0 }}
            role={i === index ? "group" : undefined}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${s.image}')` }} />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.1))" }}
              aria-hidden="true"
            />
            <div className="absolute left-8 md:left-12 bottom-8 md:bottom-12 max-w-2xl">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
              >
                {s.category}
              </span>
              <h3 className="text-[36px] font-bold mb-2" style={{ color: "var(--color-cream)" }}>
                {s.title}
              </h3>
              <p className="flex items-center gap-2 text-lg mb-3" style={{ color: "var(--color-text-gray)" }}>
                <MapPin size={18} /> {s.location}
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 mb-4">
                {s.features.map((f) => (
                  <li key={f} className="text-[16px]" style={{ color: "var(--color-cream)" }}>
                    • {f}
                  </li>
                ))}
              </ul>
              <button
                className="px-4 py-2 rounded-md border"
                style={{ borderColor: "var(--color-olive)", color: "var(--color-cream)" }}
                aria-label="View details"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
      >
        <ChevronLeft />
      </button>
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
        onClick={() => setIndex((index + 1) % slides.length)}
        aria-label="Next slide"
      >
        <ChevronRight />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: i === index ? "var(--color-olive)" : "rgba(255,255,255,0.5)" }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
