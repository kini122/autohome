"use client"

"use client"
import { useEffect, useRef, useState } from "react"

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, inView }
}

function CountUp({ to, inView }: { to: number; inView: boolean }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    let frame: number
    const start = performance.now()
    const duration = 1200
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1)
      setValue(Math.floor(p * to))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to])
  return <span>{value.toLocaleString()}</span>
}

export default function StatsBanner() {
  const { ref, inView } = useInView(0.3)
  const items = [
    { to: 150, suffix: "+", label: "Projects Completed" },
    { to: 50, suffix: "+", label: "Happy Clients" },
    { to: 15, suffix: "", label: "Years Experience" },
    { to: 98, suffix: "%", label: "Satisfaction Rate" },
  ]
  return (
    <section ref={ref} className="w-full" style={{ backgroundColor: "var(--color-cream-2)" }} aria-label="Statistics">
      <div className="container mx-auto px-6 py-[60px] max-w-[1600px]">
        <div
          className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x"
          style={{ borderColor: "rgba(0,0,0,0.08)" }}
        >
          {items.map((it, i) => (
            <div key={i} className="flex flex-col items-center justify-center gap-2 py-6">
              <div className="text-[48px] font-bold" style={{ color: "var(--color-olive)" }}>
                <CountUp to={it.to} inView={inView} />
                {it.suffix}
              </div>
              <div className="text-[16px]" style={{ color: "#333" }}>
                {it.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
