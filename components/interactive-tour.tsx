"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function InteractiveTour() {
  return (
    <section className="bg-[var(--color-nex-dark)] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.h3
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center text-3xl font-bold text-[var(--color-nex-cream)] md:text-5xl"
        >
          Interactive Smart Home Tour
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-3 max-w-3xl text-center text-[15px] text-[#B8B8B8]"
        >
          Explore how NexOreHome seamlessly integrates into every room of your house
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mx-auto mt-10 aspect-[16/9] w-full overflow-hidden rounded-xl ring-1 ring-white/10"
        >
          <Image
            src="/images/home/cross-section-house.jpg"
            alt="Cross-section visualization of a modern luxury home"
            fill
            sizes="100vw"
            className="object-cover"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  )
}
