"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export default function GalleryHero() {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])

  return (
    <section
      ref={ref}
      className="relative min-h-[70vh] flex items-center justify-center text-center overflow-hidden"
      style={{ backgroundColor: "var(--color-bg-dark)" }}
      aria-label="Gallery Hero"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: "url('/images/gallery/hero.jpg')",
          y,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.3))",
        }}
        aria-hidden="true"
      />
      <motion.div
        className="relative z-10 px-6 max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="tracking-[0.2em] uppercase text-sm mb-4" style={{ color: "var(--color-olive)" }}>
          OUR PORTFOLIO
        </p>
        <h1
          className="font-bold mb-4 leading-[1.1] text-balance"
          style={{ color: "var(--color-cream)", fontSize: "72px" }}
        >
          Inspired Installations
        </h1>
        <p className="mx-auto text-pretty" style={{ color: "var(--color-cream)", fontSize: "20px", maxWidth: 700 }}>
          Explore our portfolio of intelligent living spaces where technology meets elegance
        </p>
        <nav className="mt-6" aria-label="Breadcrumb">
          <ol className="flex items-center justify-center gap-2 text-sm" style={{ color: "var(--color-text-gray)" }}>
            <li>Home</li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">Gallery</li>
          </ol>
        </nav>
      </motion.div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div
          className="h-10 w-[2px] rounded-full animate-bounce"
          style={{ backgroundColor: "var(--color-olive)" }}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
