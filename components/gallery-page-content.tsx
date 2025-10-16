"use client"

import { useMemo, useState } from "react"
import GalleryHero from "./gallery-hero"
import StatsBanner from "./stats-banner"
import FeaturedCarousel from "./featured-carousel"
import CategoryFilter from "./category-filter"
import MasonryGallery from "./masonry-gallery"
import LightboxModal from "./lightbox-modal"
import BeforeAfterSliders from "./before-after-sliders"
import TestimonialsGrid from "./testimonials-grid"
import VideoShowcase from "./video-showcase"
import InstagramGrid from "./instagram-grid"
import CtaBanner from "./cta-banner"

type Item = {
  src: string
  alt: string
  title: string
  location: string
  category: string
}

const ALL_ITEMS: Item[] = [
  {
    src: "/modern-living-room-smart-lighting-cream-olive.jpg",
    alt: "Modern living room",
    title: "Modern Living Room",
    location: "Palm Gardens",
    category: "Residential",
  },
  {
    src: "/luxury-kitchen-smart-lighting-cream-olive.jpg",
    alt: "Luxury kitchen",
    title: "Luxury Kitchen",
    location: "Downtown",
    category: "Residential",
  },
  {
    src: "/home-office-smart-lighting-cream-olive.jpg",
    alt: "Home office",
    title: "Home Office",
    location: "Urban Core",
    category: "Residential",
  },
  {
    src: "/office-lobby-automation-cream-olive.jpg",
    alt: "Office lobby",
    title: "Office Lobby",
    location: "Tech Hub",
    category: "Commercial",
  },
  {
    src: "/restaurant-interior-smart-lighting-cream-olive.jpg",
    alt: "Restaurant interior",
    title: "Restaurant Interior",
    location: "City Center",
    category: "Commercial",
  },
  {
    src: "/villa-exterior-landscape-lighting-night-cream-oliv.jpg",
    alt: "Villa exterior",
    title: "Villa Exterior",
    location: "Palm Valley",
    category: "Outdoor Spaces",
  },
  // Fallback placeholders to reach a richer grid; these will lazy-load
  ...Array.from({ length: 12 }).map((_, i) => ({
    src: `/placeholder.svg?height=${400 + (i % 3) * 80}&width=700&query=premium%20smart%20home%20project%20${i + 1}`,
    alt: `Project ${i + 7}`,
    title: `Curated Project ${i + 7}`,
    location: ["Palm Gardens", "Downtown", "Urban Core"][i % 3],
    category: ["Residential", "Commercial", "Outdoor Spaces"][i % 3],
  })),
]

export default function GalleryPageContent() {
  const [active, setActive] = useState<string>("All Projects")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filtered = useMemo(() => {
    if (active === "All Projects") return ALL_ITEMS
    return ALL_ITEMS.filter((it) => it.category === active)
  }, [active])

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const next = () => setLightboxIndex((i) => (i + 1) % filtered.length)
  const prev = () => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length)

  return (
    <>
      <GalleryHero />
      <StatsBanner />
      <section className="py-20" style={{ backgroundColor: "var(--color-bg-dark)" }}>
        <div className="container mx-auto px-6 max-w-[1600px]">
          <div className="text-center mb-10">
            <h2 className="font-bold" style={{ color: "var(--color-cream)", fontSize: 48 }}>
              Featured Installations
            </h2>
            <p style={{ color: "var(--color-text-gray)", fontSize: 18 }}>
              Our most prestigious smart home transformations
            </p>
          </div>
          <FeaturedCarousel />
        </div>
      </section>

      <section className="sticky top-0 z-20" style={{ backgroundColor: "var(--color-cream-2)" }}>
        <div className="container mx-auto px-6 max-w-[1600px] py-5">
          <CategoryFilter active={active} onChange={setActive} />
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "var(--color-bg-dark)" }}>
        <div className="container mx-auto px-6 max-w-[1600px]">
          <MasonryGallery items={filtered} onOpen={(i) => openLightbox(i)} />
        </div>
      </section>

      <BeforeAfterSliders />
      <TestimonialsGrid />
      <VideoShowcase />
      <InstagramGrid />
      <CtaBanner />

      <LightboxModal
        open={lightboxOpen}
        images={filtered.map(({ src, alt, title, location }) => ({
          src,
          alt,
          title,
          location,
        }))}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={prev}
        onNext={next}
      />
    </>
  )
}
