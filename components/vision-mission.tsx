"use client"

import { motion } from "framer-motion"

export default function VisionMission() {
  return (
    <section aria-label="Vision and Mission" className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: "url('/images/about/vision-mission.jpg')" }}
      />
      <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.6)" }} />
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 md:px-[120px] py-[60px] md:py-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h3 className="text-[32px] md:text-[42px] font-bold" style={{ color: "var(--color-cream)" }}>
              Our Vision
            </h3>
            <p className="mt-4 text-[16px] md:text-[18px] leading-[1.6]" style={{ color: "var(--color-cream)" }}>
              To be a global leader in automation, delivering high-quality products and services, driven by a commitment
              to sustainability, innovation, and a commitment to cutting-edge technology.
            </p>
          </motion.div>

          <div
            className="hidden md:block my-auto h-full w-px justify-self-center"
            style={{ backgroundColor: "rgba(250,247,240,0.6)" }}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <h3 className="text-[32px] md:text-[42px] font-bold" style={{ color: "var(--color-cream)" }}>
              Our Mission
            </h3>
            <p className="mt-4 text-[16px] md:text-[18px] leading-[1.6]" style={{ color: "var(--color-cream)" }}>
              To enhance lifestyles of lives by making homes safer, more comfortable, and more interactive.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
