"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

export default function SecondaryHero() {
  return (
    <section className="bg-[#1a1a1a]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-6 py-16 md:grid-cols-2 md:px-10">
        <motion.div
          className="relative aspect-[16/10] w-full overflow-hidden rounded-lg"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Image
            src="/images/home/secondary-hero.jpg"
            alt="Family using smart home control tablet"
            fill
            sizes="(max-width: 1024px) 100vw, 700px"
            className="object-cover"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <p className="text-pretty text-[var(--color-nex-cream)]/90 text-lg">
            Experience the pinnacle of luxury living with{" "}
            <span className="font-semibold text-[var(--color-nex-olive)]">NexOreHome&apos;s</span>{" "}
            <span className="font-semibold">home automation</span> solutions
          </p>
          <Link
            href="#products"
            className="w-fit rounded-md border-2 border-[var(--color-nex-olive)] px-8 py-3 text-[var(--color-nex-cream)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[var(--color-nex-olive)] hover:text-[var(--color-nex-cream)]"
          >
            Learn More
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
