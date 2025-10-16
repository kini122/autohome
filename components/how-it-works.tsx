"use client"

import { motion } from "framer-motion"
import { MessagesSquare, PencilRuler, Wrench, LifeBuoy as Lifebuoy } from "lucide-react"
import Image from "next/image"

const steps = [
  { icon: MessagesSquare, title: "Consultation", desc: "We understand your needs and vision." },
  { icon: PencilRuler, title: "Custom Design", desc: "Tailored solutions for your space." },
  { icon: Wrench, title: "Installation", desc: "Expert setup, zero hassle." },
  { icon: Lifebuoy, title: "Ongoing Support", desc: "24/7 assistance and updates." },
]

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Your Journey to Smart Living</h2>
        <p className="mt-3 text-foreground/80">A streamlined process from vision to everyday comfort.</p>
      </div>

      <div className="mt-10">
        <div className="relative mx-auto max-w-5xl">
          {/* connecting line */}
          <div aria-hidden className="absolute left-0 right-0 top-6 h-1 bg-secondary" />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                className="relative"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                <div className="relative z-10 flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-primary bg-card">
                    <s.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-primary">{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="text-base font-medium">{s.title}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-foreground/80">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 overflow-hidden rounded-xl border">
        <Image
          src="/images/how-it-works.jpg"
          alt="Professional consultation with home automation specialist"
          width={1600}
          height={900}
          className="h-auto w-full object-cover"
          loading="lazy"
        />
      </div>
    </section>
  )
}
