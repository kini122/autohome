"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function HomeHero() {
  return (
    <section className="relative h-[80vh] min-h-[640px] w-full overflow-hidden bg-[var(--color-nex-dark)]">
      {/* Background image */}
      <Image
        src="/images/home/hero.jpg"
        alt="Modern luxury living room interior"
        fill
        priority
        className="object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      <div className="relative mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 md:px-10">
        {/* Left content */}
        <motion.div
          className="max-w-[600px]"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-pretty text-[40px] font-bold leading-tight text-[var(--color-nex-cream)] md:text-[56px] md:leading-[70px]">
            Elevate Your Lifestyle with Intelligent Home Automation
          </h1>
        </motion.div>

        {/* Right 2x2 thumbnails on bottom-right */}
        <motion.div
          className="hero-thumbs-panel absolute bottom-8 right-6 w-[280px] rounded-lg bg-black/35 p-3 backdrop-blur md:right-10 md:w-[300px]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          aria-label="Product thumbnails"
        >
          <div className="grid grid-cols-2 gap-3">
            {[
              { src: "/images/home/smart-lights.jpg", alt: "Smart Lights" },
              { src: "/images/home/smart-switches.jpg", alt: "Smart Switches" },
              { src: "/images/home/smart-sensors.jpg", alt: "Smart Sensors" },
              { src: "/images/home/smart-locks.jpg", alt: "Smart Locks" },
            ].map((item) => (
              <div
                key={item.alt}
                className="group relative aspect-square overflow-hidden rounded-md ring-1 ring-white/10"
              >
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 40vw, 140px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-[var(--color-nex-olive)]/30 blur-[1px]" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
