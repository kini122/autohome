"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const cards = [
  {
    title: "Smart Lights",
    desc: "Illuminate your space with intelligent lighting that adapts to your mood and schedule",
    img: "/images/home/smart-lights.jpg",
  },
  {
    title: "Smart Switches",
    desc: "Control your entire home's lighting and appliances with elegant touch panels and voice commands",
    img: "/images/home/smart-switches.jpg",
  },
  {
    title: "Smart Sensors",
    desc: "Advanced motion, temperature, and environmental sensors that make your home responsive and efficient",
    img: "/images/home/smart-sensors.jpg",
  },
  {
    title: "Smart Locks",
    desc: "Keyless entry with fingerprint, code, and remote access for ultimate security and convenience",
    img: "/images/home/smart-locks.jpg",
  },
  {
    title: "Control Panels",
    desc: "Centralized control hubs that put every smart device at your fingertips with intuitive interfaces",
    img: "/images/home/control-panels.jpg",
  },
  {
    title: "Smart Knobs",
    desc: "Intelligent climate control knobs and dimmers with precision temperature and lighting adjustment",
    img: "/images/home/smart-knobs.jpg",
  },
]

export default function ProductShowcaseGrid() {
  return (
    <section id="products" className="bg-[#2a2a2a] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-8 flex items-end justify-between md:mb-12">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-[var(--color-nex-olive)]">
              Our Solutions
            </div>
            <h2 className="mt-2 text-pretty text-3xl font-bold text-[var(--color-nex-cream)] md:text-5xl">
              Transforming Home, Elevating Lives
            </h2>
          </div>
          <Link
            href="#contact"
            className="hidden text-sm font-medium text-[var(--color-nex-olive)] hover:underline md:inline-block"
          >
            Begin your journey →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
              className="group overflow-hidden rounded-xl bg-black/30 ring-1 ring-white/10 transition-transform duration-200 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(107,142,35,0.25)]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={card.img || "/placeholder.svg"}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                {/* Olive accent line bottom-left */}
                <div className="absolute bottom-0 left-0 h-1.5 w-16 bg-[var(--color-nex-olive)]" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--color-nex-cream)]">{card.title}</h3>
                <p className="mt-2 text-sm text-[#B8B8B8]">{card.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
