"use client"

"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Wifi, Gem, Sparkles, Headset, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useState, useRef } from "react"

const features = [
  {
    title: "Certified Integrators",
    desc: "Our team holds industry certifications and 15+ years of factory automation experience",
    icon: Award,
  },
  {
    title: "Wireless Solutions",
    desc: "Retrofit existing homes without rewiring using advanced wireless protocols",
    icon: Wifi,
  },
  {
    title: "Uncompromising Quality",
    desc: "Premium components and meticulous installation ensure lasting performance",
    icon: Gem,
  },
  {
    title: "Aesthetic Brilliance",
    desc: "Seamlessly integrated technology that enhances your home's elegance",
    icon: Sparkles,
  },
  {
    title: "Customer Support",
    desc: "Dedicated 24/7 support with guaranteed 48-hour response time",
    icon: Headset,
  },
]

function RightColumnSlideshow() {
  const slides = [
    {
      src: "/images/home/villa-exterior.jpg",
      caption: "Luxury Villa Automation - Complete smart home integration",
    },
    {
      src: "/images/home/pool-scene.jpg",
      caption: "Outdoor Entertainment - Smart lighting and audio systems",
    },
    {
      src: "/images/home/house-exterior-night.jpg",
      caption: "Whole Home Integration - Unified control ecosystem",
    },
  ]

  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const manualRef = useRef<number | null>(null)

  useEffect(() => {
    if (paused) return

    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 3000)
    return () => window.clearInterval(id)
  }, [paused, slides.length])

  const goPrev = () => {
    setIndex((i) => (i - 1 + slides.length) % slides.length)
    // briefly pause autoplay after manual navigation
    if (manualRef.current) window.clearTimeout(manualRef.current)
    setPaused(true)
    manualRef.current = window.setTimeout(() => setPaused(false), 3000)
  }

  const goNext = () => {
    setIndex((i) => (i + 1) % slides.length)
    if (manualRef.current) window.clearTimeout(manualRef.current)
    setPaused(true)
    manualRef.current = window.setTimeout(() => setPaused(false), 3000)
  }

  return (
    <div
      className="relative overflow-hidden rounded-md min-h-[420px] md:min-h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <figure
          key={s.caption}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
            i === index ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          role={i === index ? "group" : undefined}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${slides.length}`}
        >
          <div className="absolute inset-0">
            <Image
              src={s.src}
              alt={s.caption}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority={i === 0}
            />
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 bg-black/45 p-3 text-sm text-white">
            {s.caption}
          </figcaption>
        </figure>
      ))}

      {/* Arrows */}
      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full flex items-center justify-center bg-[var(--color-nex-olive)] text-[var(--color-nex-cream)] shadow-md"
        aria-label="Previous slide"
      >
        <ChevronLeft />
      </button>

      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full flex items-center justify-center bg-[var(--color-nex-olive)] text-[var(--color-nex-cream)] shadow-md"
        aria-label="Next slide"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full ${i === index ? "bg-[var(--color-nex-olive)]" : "bg-white/50"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}
      </div>
    </div>
  )
}

export default function WhyNexOreHome() {
  return (
    <section className="bg-[#1a1a1a] py-16 md:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 md:grid-cols-2 md:px-10">
        {/* Left Feature List */}
        <div>
          <h3 className="text-3xl font-bold text-[var(--color-nex-cream)] md:text-[36px]">WHY NEXOREHOME?</h3>
          <p className="mt-3 max-w-prose text-[15px] text-[#B8B8B8]">
            NexOreHome transforms your living space into a sanctuary of luxury and innovation. Here&apos;s why
            homeowners nationwide choose us to elevate their lifestyle:
          </p>

          <ul className="mt-8 grid gap-5">
            {features.map((f, idx) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex items-start gap-4 rounded-lg border border-white/10 p-4"
              >
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-nex-olive)]">
                  <f.icon className="h-5 w-5 text-[var(--color-nex-cream)]" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[18px] font-semibold text-[var(--color-nex-cream)]">{f.title}</h4>
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-[var(--color-nex-cream)]/80"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#B8B8B8]">{f.desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right: Auto Slideshow covering full right column */}
        <RightColumnSlideshow />
      </div>
    </section>
  )
}
