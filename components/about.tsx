"use client"

import React from "react"

import { motion } from "framer-motion"
import { BadgeCheck, Leaf, Star, Sparkles } from "lucide-react"

const values = [
  { icon: Sparkles, title: "Luxury Design" },
  { icon: Leaf, title: "Sustainable Innovation" },
  { icon: Star, title: "Customer Excellence" },
]

const rows = [
  { feature: "Energy Efficiency", trad: "Standard", smart: "Optimized" },
  { feature: "Security Level", trad: "Basic", smart: "Advanced, AI-Powered" },
  { feature: "Convenience", trad: "Manual Controls", smart: "Voice & Automation" },
  { feature: "Property Value", trad: "Unchanged", smart: "Enhanced" },
]

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
        {/* Left: Story */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Redefining Modern Living</h2>
          <p className="mt-4 text-pretty leading-relaxed text-foreground/80">
            NexOreHome is dedicated to crafting intelligent living spaces that combine cutting-edge technology with
            timeless elegance. Our mission is to deliver home automation solutions that enhance comfort, security, and
            energy efficiency while maintaining aesthetic sophistication.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {values.map((v, i) => (
              <motion.li
                key={v.title}
                className="flex items-center gap-2 rounded-lg border bg-card p-3"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
              >
                <v.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="text-sm font-medium">{v.title}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right: Comparison */}
        <motion.div
          className="rounded-xl border bg-card p-6"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold">Why Choose NexOreHome</h3>
          <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div className="font-medium text-foreground/70">Feature</div>
            <div className="font-medium text-foreground/70">Traditional Homes</div>
            <div className="font-medium text-foreground/70">Smart Homes</div>

            {rows.map((row) => (
              <React.Fragment key={row.feature}>
                <div className="py-2 font-medium">{row.feature}</div>
                <div className="py-2">{row.trad}</div>
                <div className="flex items-center gap-2 py-2">
                  <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{row.smart}</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
