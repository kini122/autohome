"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const partners = [
  { name: "Apple HomeKit", file: "/logos/apple-homekit.svg" },
  { name: "SmartThings", file: "/logos/smartthings.svg" },
  { name: "Google Home", file: "/logos/google-home.svg" },
  { name: "IFTTT", file: "/logos/ifttt.svg" },
  { name: "Amazon Alexa", file: "/logos/amazon-alexa.svg" },
  { name: "Matter", file: "/logos/matter.svg" },
  { name: "Zigbee 3.0", file: "/logos/zigbee-3-0.svg" },
  { name: "Home Assistant", file: "/logos/home-assistant.svg" },
]

export default function PartnersLogos() {
  return (
    <section className="bg-[var(--secondary)] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center text-2xl font-semibold text-[var(--foreground)] md:text-3xl"
        >
          Best in Class Smart Home Devices compatible with
        </motion.h3>

        <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {partners.map(({ name, file }, idx) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.06 }}
              className="opacity-90 transition-transform hover:scale-105"
              aria-label={`${name} logo`}
            >
              <Image
                src={file}
                alt={`${name} logo`}
                width={140}
                height={60}
                className="object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
