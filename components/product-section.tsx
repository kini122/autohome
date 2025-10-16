"use client"

import { motion } from "framer-motion"

type Props = {
  title: string
  subtitle: string
  desc: string
  imageSrc: string
  imageLeft?: boolean
}

export default function ProductSection({ title, subtitle, desc, imageSrc, imageLeft = false }: Props) {
  const imageVariants = {
    hidden: { opacity: 0, x: imageLeft ? -100 : 100 },
    show: { opacity: 1, x: 0 },
  }
  const contentVariants = {
    hidden: { opacity: 0, x: imageLeft ? 100 : -100 },
    show: { opacity: 1, x: 0 },
  }

  return (
    <section id="sections" className="w-full bg-nex-dark">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-20 md:grid-cols-2 md:gap-10 md:px-16 lg:py-24">
        <div className={imageLeft ? "order-1" : "order-2"}>
          <motion.div
            className="relative h-64 w-full overflow-hidden rounded-md shadow-2xl md:h-[360px] lg:h-[420px]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            variants={imageVariants}
            style={{
              boxShadow: "0 12px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(107,142,35,0.15)",
            }}
          >
            <img
              src={imageSrc || "/placeholder.svg"}
              alt={title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ boxShadow: "inset 0 0 80px rgba(0,0,0,0.35)" }}
              aria-hidden="true"
            />
          </motion.div>
        </div>

        <div className={imageLeft ? "order-2" : "order-1"}>
          <motion.div
            className="flex h-full flex-col justify-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            variants={contentVariants}
          >
            <h2 className="text-4xl font-bold leading-tight text-nex-cream">{title}</h2>
            <p className="mt-2 text-xl font-medium text-nex-olive">{subtitle}</p>
            <p className="mt-6 text-base font-light leading-8 text-[#CCCCCC]">{desc}</p>
            <div className="mt-8">
              <a
                href="#"
                className="inline-block rounded-[4px] border-2 border-nex-olive px-8 py-3 text-sm font-medium text-nex-cream transition-all duration-300 hover:scale-[1.05] hover:bg-nex-olive hover:text-nex-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              >
                Read More
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
