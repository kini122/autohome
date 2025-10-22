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
  // Explicit curated projects 7-18
  {
    src: "/images/gallery/10.jpg",
    alt: "Project 7 - Palm Gardens residential",
    title: "Curated Project 7",
    location: "Palm Gardens",
    category: "Residential",
  },
  {
    src: "/images/gallery/11.jpg",
    alt: "Project 8 - Downtown commercial",
    title: "Curated Project 8",
    location: "Downtown",
    category: "Commercial",
  },
  {
    src: "/images/gallery/12.jpg",
    alt: "Project 9 - Urban Core outdoor",
    title: "Curated Project 9",
    location: "Urban Core",
    category: "Outdoor Spaces",
  },
  {
    src: "/images/gallery/featured-1.jpg",
    alt: "Project 10 - Palm Gardens residential",
    title: "Curated Project 10",
    location: "Palm Gardens",
    category: "Residential",
  },
  {
    src: "/images/gallery/featured-2.jpg",
    alt: "Project 11 - Downtown commercial",
    title: "Curated Project 11",
    location: "Downtown",
    category: "Commercial",
  },
  {
    src: "/images/gallery/featured-5.jpg",
    alt: "Project 12 - Urban Core outdoor",
    title: "Curated Project 12",
    location: "Urban Core",
    category: "Outdoor Spaces",
  },
  {
    src: "/images/gallery/featured-1.jpg",
    alt: "Project 13 - Palm Gardens residential",
    title: "Curated Project 13",
    location: "Palm Gardens",
    category: "Residential",
  },
  {
    src: "/images/gallery/featured-2.jpg",
    alt: "Project 14 - Downtown commercial",
    title: "Curated Project 14",
    location: "Downtown",
    category: "Commercial",
  },
  {
    src: "/images/gallery/featured-5.jpg",
    alt: "Project 15 - Urban Core outdoor",
    title: "Curated Project 15",
    location: "Urban Core",
    category: "Outdoor Spaces",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2F1a871e30e16048b688b775174ccf675b",
    alt: "Project 16 - Palm Gardens residential",
    title: "Curated Project 16",
    location: "Palm Gardens",
    category: "Residential",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Ffc2deabe8aef434b9e7b8c1ef16921f0",
    alt: "Project 17 - Downtown commercial",
    title: "Curated Project 17",
    location: "Downtown",
    category: "Commercial",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Fbb2a754728f244cf829f938cf68c28f2",
    alt: "Project 18 - Urban Core outdoor",
    title: "Curated Project 18",
    location: "Urban Core",
    category: "Outdoor Spaces",
  },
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
