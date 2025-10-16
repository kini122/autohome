"use client"

import { motion } from "framer-motion"

export default function ProductsHero() {
  return (
    <section className="relative h-[85vh] md:h-[90vh] w-full overflow-hidden" aria-label="Products Hero">
      <img
        src="/images/products/hero.jpg"
        alt="Luxury modern living room with smart home control panel"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center md:px-10">
        <motion.h1
          className="text-balance text-3xl font-semibold text-nex-cream md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Experience the Future of Living with NexOreHome
        </motion.h1>
        <motion.p
          className="mt-6 max-w-3xl text-pretty text-sm leading-8 text-[#CCCCCC] md:text-base"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          At NexOreHome, we've redefined the way you interact with your living space. From intelligent lighting that
          adapts to your mood, to advanced security systems that provide peace of mind, our cutting-edge solutions
          seamlessly integrate into your lifestyle. Discover how our innovative automation technology can transform your
          house into a smart, efficient, and luxurious home.
        </motion.p>
        <motion.a
          href="#sections"
          className="mt-8 inline-block rounded-[4px] border-2 border-transparent bg-nex-olive px-8 py-3 text-sm font-medium text-nex-cream transition-transform duration-300 hover:scale-[1.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{ boxShadow: "0 8px 24px rgba(107, 142, 35, 0.35)" }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          Explore Solutions
        </motion.a>
      </div>
    </section>
  )
}
