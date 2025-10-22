"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Wifi, Gem, Sparkles, Headset, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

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

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => window.clearInterval(id)
  }, [paused, slides.length])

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
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" aria-hidden="true" />
          <figcaption className="absolute inset-x-0 bottom-0 p-3 text-sm text-[var(--color-nex-cream)] bg-black/35 backdrop-blur">
            {s.caption}
          </figcaption>
        </figure>
      ))}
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
