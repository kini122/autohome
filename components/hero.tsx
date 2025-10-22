"use client"

"use client"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Lightbulb, ShieldCheck, Mic, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  { icon: Lightbulb, title: "Smart Lighting" },
  { icon: ShieldCheck, title: "Security Systems" },
  { icon: Mic, title: "Voice Integration" },
  { icon: Leaf, title: "Energy Management" },
]

export default function Hero() {
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.2)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="relative isolate">
      {/* Background image with overlay and parallax translate */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/images/home-hero.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translateY(${offset}px)`,
          transition: "transform 50ms linear",
          willChange: "transform",
        }}
      />
      <div aria-hidden className="absolute inset-0 bg-black/30" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className="flex min-h-[100svh] flex-col items-center justify-center py-28 text-center">
          <motion.h1
            className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            NexOreHome
          </motion.h1>
          <motion.p
            className="mt-2 text-pretty text-xl text-white/90 md:text-2xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            Where Innovation Meets Comfort
          </motion.p>
          <motion.p
            className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/85 md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Experience the future of living with intelligent automation that adapts to your lifestyle.
          </motion.p>
          <motion.div
            className="mt-8 flex items-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <Button asChild className="bg-primary text-primary-foreground hover:opacity-90">
              <a href="/products">Explore Solutions</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-primary text-white hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <a href="/contact">Schedule Demo</a>
            </Button>
          </motion.div>

          {/* Feature strip */}
          <div className="mt-14 grid w-full grid-cols-2 gap-4 md:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="rounded-lg border bg-card/90 p-4 text-left shadow-sm backdrop-blur"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <f.icon className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
                <p className="text-sm font-medium">{f.title}</p>
              </motion.div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <span className="block h-8 w-4 rounded-full border-2 border-white/80">
              <span className="mx-auto mt-1 block h-2 w-1 rounded bg-white/80 animate-bounce" />
            </span>
            <span className="sr-only">Scroll</span>
          </div>
        </div>
      </div>
    </div>
  )
}
