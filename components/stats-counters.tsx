"use client"

"use client"
import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
  { label: "Happy Clients", value: 500, suffix: "+" },
  { label: "Installations", value: 1000, suffix: "+" },
  { label: "Smart Devices Integrated", value: 50, suffix: "+" },
  { label: "Customer Satisfaction", value: 98, suffix: "%" },
]

export default function StatsCounters() {
  return (
    <section className="bg-secondary/60 py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <CounterCard key={s.label} label={s.label} value={s.value} suffix={s.suffix} delay={i * 0.08} />
        ))}
      </div>
    </section>
  )
}

function CounterCard({
  label,
  value,
  suffix,
  delay = 0,
}: { label: string; value: number; suffix?: string; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setCount(Math.floor(value * p))
      if (p < 1) requestAnimationFrame(tick)
    }
    const raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      className="rounded-xl border bg-card p-6 text-center"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="text-3xl font-semibold text-primary md:text-4xl">
        {count}
        {suffix}
      </div>
      <div className="mt-2 text-sm text-foreground/80">{label}</div>
    </motion.div>
  )
}
