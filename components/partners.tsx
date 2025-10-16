"use client"

import { motion } from "framer-motion"

const partners = ["Google Home", "Amazon Alexa", "Apple HomeKit", "Philips Hue", "Samsung", "Sonos"]

export default function Partners() {
  return (
    <section className="bg-secondary/50 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <h3 className="text-center text-lg font-medium text-foreground/80">Powered by Industry Leaders</h3>
        <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 md:grid-cols-6">
          {partners.map((p, i) => (
            <motion.div
              key={p}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="w-full rounded-md border bg-card px-4 py-3 text-center text-sm font-medium text-foreground/70"
            >
              {p}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
