"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Mic, Globe, LineChart, ShieldCheck } from "lucide-react"

const leftFeatures = [
  {
    title: "Simple Interface",
    desc: "Intuitive dashboard puts every device at your fingertips with beautiful, easy-to-navigate controls",
  },
  {
    title: "Total Control",
    desc: "Manage lighting, climate, security, entertainment, and more from a single unified application",
  },
  {
    title: "Smart Automation",
    desc: "Create custom scenes and schedules that automatically adjust your home to match your lifestyle",
  },
  {
    title: "Secure & Private",
    desc: "Advanced encryption and local-first control ensure your home data stays private and under your ownership",
  },
]

const rightFeatures = [
  {
    title: "Voice Control",
    desc: "Seamlessly integrates with Alexa, Google Assistant, and Siri for hands-free operation",
    icon: Mic,
  },
  {
    title: "Remote Access",
    desc: "Control and monitor your home from anywhere in the world with secure cloud connectivity",
    icon: Globe,
  },
  {
    title: "Energy Insights",
    desc: "Track energy consumption and optimize efficiency with detailed analytics and AI recommendations",
    icon: LineChart,
  },
  {
    title: "Priority Security",
    desc: "Enterprise-grade security features include per-device auth, end-to-end encryption, and secure remote access",
    icon: ShieldCheck,
  },
]

export default function OneAppControl() {
  return (
    <section className="bg-[#1a1a1a] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center text-3xl font-bold text-[var(--color-nex-cream)] md:text-5xl"
        >
          One App, Total Control
        </motion.h3>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-3">
          {/* Left features */}
          <ul className="grid gap-6">
            {leftFeatures.map((f, idx) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-md border border-white/10 p-4"
              >
                <h4 className="text-[16px] font-semibold text-[var(--color-nex-cream)]">{f.title}</h4>
                <p className="mt-1 text-sm text-[#B8B8B8]">{f.desc}</p>
              </motion.li>
            ))}
          </ul>

          {/* Center phone mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="relative mx-auto grid h-full place-items-center"
          >
            <div className="relative w-[260px] overflow-hidden rounded-[28px] border border-white/10 bg-black/60 p-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[22px] bg-black">
                <Image
                  src="/images/home/phone-mock.jpg"
                  alt="NexOreHome app interface"
                  fill
                  sizes="260px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right features */}
          <ul className="grid gap-6">
            {rightFeatures.map((f, idx) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex items-start gap-4 rounded-md border border-white/10 p-4"
              >
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-nex-olive)]">
                  <f.icon className="h-5 w-5 text-[var(--color-nex-cream)]" />
                </div>
                <div>
                  <h4 className="text-[16px] font-semibold text-[var(--color-nex-cream)]">{f.title}</h4>
                  <p className="mt-1 text-sm text-[#B8B8B8]">{f.desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
