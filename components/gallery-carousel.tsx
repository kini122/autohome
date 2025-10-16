"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import Image from "next/image"

const slides = [
  {
    src: "/images/gallery/1.jpg",
    name: "Golden Hour Living Room",
    location: "Los Angeles, CA",
    features: ["Smart lighting", "Voice control", "Scene presets"],
  },
  {
    src: "/images/gallery/4.jpg",
    name: "Modern Office Automation",
    location: "New York, NY",
    features: ["Automated presentation", "Zones", "Scheduling"],
  },
  {
    src: "/images/gallery/7.jpg",
    name: "Villa Security & Lighting",
    location: "Miami, FL",
    features: ["Cameras", "Smart locks", "Landscape lighting"],
  },
  {
    src: "/images/gallery/10.jpg",
    name: "Luxury Bedroom Scenes",
    location: "Austin, TX",
    features: ["Night mode", "Ambient scenes", "Energy saving"],
  },
]

export default function GalleryCarousel() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 hidden">
      <Swiper autoplay={{ delay: 5000 }} loop>
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="overflow-hidden rounded-xl border bg-card">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src={s.src || "/placeholder.svg"}
                  alt={`${s.name} — ${s.location}`}
                  fill
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
              <div className="p-4">
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <h3 className="text-lg font-medium">{s.name}</h3>
                  <span className="text-sm text-foreground/70">{s.location}</span>
                </div>
                <ul className="mt-2 flex flex-wrap gap-2 text-sm text-foreground/80">
                  {s.features.map((f) => (
                    <li key={f} className="rounded-full border px-2 py-0.5">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
