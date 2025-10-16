"use client"

import { motion } from "framer-motion"

export default function AboutHero() {
  return (
    <section aria-label="About NexOreHome hero" className="relative min-h-[80vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: "url('/images/about/hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-[120px] py-24 flex min-h-[80vh] items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl"
        >
          <h1
            className="text-[40px] md:text-[64px] font-bold leading-[1.1] text-balance"
            style={{ color: "var(--color-cream)" }}
          >
            Transforming Spaces, Elevating Lives
          </h1>
          <p className="mt-4 text-[16px] md:text-[18px] leading-7" style={{ color: "rgba(250,247,240,0.8)" }}>
            Fifteen years of automation expertise, now enhancing your home with seamless smart technology
          </p>
        </motion.div>
      </div>
    </section>
  )
}
