"use client"

import { motion } from "framer-motion"

const imgClass =
  "w-full h-full object-cover grayscale-[20%] transition duration-300 ease-out hover:grayscale-0 hover:scale-[1.05]"

export default function ShowcaseImages() {
  return (
    <section aria-label="Showcase images" style={{ backgroundColor: "var(--color-dark)" }}>
      <div className="mx-auto max-w-[1400px] px-0 md:px-[120px] py-[60px] md:py-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.6 }}
            className="aspect-[1/1] md:aspect-[4/5] overflow-hidden"
          >
            <img
              src="/images/about/showcase-left.jpg"
              alt="Minimalist modern living room with double-height ceiling"
              loading="lazy"
              className={imgClass}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="aspect-[1/1] md:aspect-[4/5] overflow-hidden"
          >
            <img
              src="/images/about/showcase-right.jpg"
              alt="Luxury hotel lobby reception with warm LED lighting"
              loading="lazy"
              className={imgClass}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
