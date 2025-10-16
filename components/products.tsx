"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Lightbulb, ShieldCheck, Mic, Leaf, BatteryCharging, Tv2, Refrigerator, Blinds, ArrowRight } from "lucide-react"

type Item = {
  icon: React.ComponentType<{ className?: string }>
  title: string
  desc: string
}

const items: Item[] = [
  { icon: Lightbulb, title: "Smart Lighting", desc: "Adaptive illumination for every moment." },
  { icon: Leaf, title: "Climate Control", desc: "Perfect temperature, automated comfort." },
  { icon: ShieldCheck, title: "Security Systems", desc: "AI-powered protection 24/7." },
  { icon: Mic, title: "Voice Integration", desc: "Control everything with your voice." },
  { icon: BatteryCharging, title: "Energy Management", desc: "Reduce consumption, increase savings." },
  { icon: Tv2, title: "Entertainment Systems", desc: "Immersive audio-visual experiences." },
  { icon: Refrigerator, title: "Smart Appliances", desc: "Kitchen and laundry automation." },
  { icon: Blinds, title: "Motorized Blinds", desc: "Natural light at your command." },
]

export default function Products() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Intelligent Solutions for Modern Living
        </h2>
        <p className="mt-3 text-pretty text-foreground/80">
          Elegant automation across lighting, climate, security, and more.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.article
            key={it.title}
            className="group rounded-xl border bg-card p-6 shadow-sm transition-transform will-change-transform hover:-translate-y-1 hover:shadow-md"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
          >
            <it.icon className="h-7 w-7 text-primary" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-medium">{it.title}</h3>
            <p className="mt-2 text-sm text-foreground/80">{it.desc}</p>
            <a
              href="/products"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              aria-label={`Learn more about ${it.title}`}
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
