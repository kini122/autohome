"use client"

"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Award, Wifi, Gem, Sparkles, Headset, ArrowRight } from "lucide-react"
import { Timeline } from "@/components/ui/timeline"

const features = [
  {
    title: "Certified Integrators",
    desc: "Our team holds industry certifications and 15+ years of factory automation experience",
    icon: Award,
  },
  {
    title: "Wireless Solutions",
    desc: "Retrofit existing homes without rewiring using advanced wireless protocols",
    icon: Wifi,
  },
  {
    title: "Uncompromising Quality",
    desc: "Premium components and meticulous installation ensure lasting performance",
    icon: Gem,
  },
  {
    title: "Aesthetic Brilliance",
    desc: "Seamlessly integrated technology that enhances your home's elegance",
    icon: Sparkles,
  },
  {
    title: "Customer Support",
    desc: "Dedicated 24/7 support with guaranteed 48-hour response time",
    icon: Headset,
  },
]

import useEmblaCarousel from "embla-carousel-react"
import { useCallback, useEffect, useState } from "react"

export default function WhyNexOreHome() {
  const slides = [
    {
      src: "/images/home/villa-exterior.jpg",
      caption: "Luxury Villa Automation - Complete smart home integration",
    },
    {
      src: "/images/home/pool-scene.jpg",
      caption: "Outdoor Entertainment - Smart lighting and audio systems",
    },
    {
      src: "/images/home/house-exterior-night.jpg",
      caption: "Whole Home Integration - Unified control ecosystem",
    },
  ]

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", containScroll: "trimSnaps" })
  const [selected, setSelected] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelected(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on("select", onSelect)
    onSelect()
  }, [emblaApi, onSelect])

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev()
  const scrollNext = () => emblaApi && emblaApi.scrollNext()

  return (
    <>
      <section className="bg-[#1a1a1a] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 md:grid-cols-2 md:px-10 md:items-stretch md:min-h-[480px]">
          {/* Left Feature List */}
          <div className="flex flex-col">
            <h3 className="text-3xl font-bold text-[var(--color-nex-cream)] md:text-[36px]">WHY NEXOREHOME?</h3>
            <p className="mt-3 max-w-prose text-[15px] text-[#B8B8B8]">
              NexOreHome transforms your living space into a sanctuary of luxury and innovation. Here&apos;s why
              homeowners nationwide choose us to elevate their lifestyle:
            </p>

            <ul className="mt-8 grid gap-5">
              {features.map((f, idx) => (
                <motion.li
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="flex items-start gap-4 rounded-lg border border-white/10 p-4"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--color-nex-olive)]">
                    <f.icon className="h-5 w-5 text-[var(--color-nex-cream)]" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[18px] font-semibold text-[var(--color-nex-cream)]">{f.title}</h4>
                      <span
                        aria-hidden="true"
                        className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-[var(--color-nex-cream)]/80"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#B8B8B8]">{f.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right: horizontal carousel (full right half) */}
          <div className="h-full w-full">
            <div className="relative h-full w-full">
              <div className="embla h-full overflow-hidden" ref={emblaRef}>
                <div className="flex h-full">
                  {slides.map((s, idx) => (
                    <div key={s.caption} className="embla__slide min-w-full flex-shrink-0 h-full rounded-md overflow-hidden">
                      <motion.figure
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: idx * 0.06 }}
                        className="relative h-full w-full"
                      >
                        <Image
                          src={s.src || "/placeholder.svg"}
                          alt={s.caption}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 80vw, 640px"
                        />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-black/45 p-3 text-sm text-white">
                          {s.caption}
                        </figcaption>
                      </motion.figure>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2 z-10">
                <button
                  onClick={scrollPrev}
                  aria-label="Previous"
                  className="rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
                >
                  ‹
                </button>
                <button
                  onClick={scrollNext}
                  aria-label="Next"
                  className="rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
                >
                  ›
                </button>
              </div>

              <div className="absolute right-6 bottom-6 z-10 flex items-center gap-2">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => emblaApi && emblaApi.scrollTo(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 w-8 rounded-full ${selected === idx ? "bg-[var(--color-nex-olive)]" : "bg-white/20"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Timeline: Planning & Process (uses local Timeline component) */}
      <section className="bg-[#faf7f0] py-12 md:py-16">
        <div className="max-w-[1100px] pr-10 ml-[190px]">
          <h3 className="text-[46px] font-bold text-[var(--foreground)] leading-[48px]">Our Planning & Implementation Process</h3>
          <p className="mt-2 text-[20px] leading-[20px] text-[#6b6b6b] max-w-[603px]">
            From initial consultation to ongoing support, we guide you through a thoughtful, step-by-step process
            to deliver a seamless smart home experience.
          </p>
        </div>

        <div className="mt-8">
          <Timeline
            data={[
              {
                title: "1 Consultation & Site Survey",
                content: (
                  <div className="max-w-4xl">
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
                      We assess your home, lifestyle, and goals to create a tailored automation plan.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <img src="https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2F1a871e30e16048b688b775174ccf675b" alt="site survey" loading="lazy" className="rounded-lg object-cover h-[156px] w-full" />
                      <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=60&auto=format&fit=crop" alt="consultation" loading="lazy" className="rounded-lg object-cover h-[156px] w-full" />
                    </div>
                  </div>
                ),
              },
              {
                title: "2 Design & Specification",
                content: (
                  <div className="max-w-4xl">
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
                      Detailed system design, equipment selection, and integration planning for aesthetics and reliability.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <img src="https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Ffc2deabe8aef434b9e7b8c1ef16921f0" alt="design" loading="lazy" className="rounded-lg object-cover h-[156px] w-full" />
                      <img src="https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Fbc1ba1c233b44d9f943044f06d5abb4a" alt="spec" loading="lazy" className="rounded-lg object-cover h-[156px] w-full" />
                    </div>
                  </div>
                ),
              },
              {
                title: "3 Professional Installation",
                content: (
                  <div className="max-w-4xl">
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
                      Certified technicians install hardware with minimal disruption and attention to finish details.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=60&auto=format&fit=crop" alt="installation" className="rounded-lg object-cover h-[156px] w-full" />
                      <img src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1200&q=60&auto=format&fit=crop" alt="technician" className="rounded-lg object-cover h-[156px] w-full" />
                    </div>
                  </div>
                ),
              },
              {
                title: "4 Integration & Testing",
                content: (
                  <div className="max-w-4xl">
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
                      Systems are integrated, calibrated, and tested across devices to ensure flawless operation.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <img src="https://images.unsplash.com/photo-1537498425277-c283d32ef9db?w=1200&q=60&auto=format&fit=crop" alt="integration" className="rounded-lg object-cover h-[156px] w-full" />
                      <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=60&auto=format&fit=crop" alt="testing" className="rounded-lg object-cover h-[156px] w-full" />
                    </div>
                  </div>
                ),
              },
              {
                title: "5 Handover & Support",
                content: (
                  <div className="max-w-4xl">
                    <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base mb-4">
                      We train homeowners and provide ongoing support and maintenance plans.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <img src="https://cdn.builder.io/api/v1/image/assets%2F587546ad8c244b4d84afa236ebe7a32d%2Fbb2a754728f244cf829f938cf68c28f2" alt="handover" loading="lazy" className="rounded-lg object-cover h-[156px] w-full" />
                      <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=60&auto=format&fit=crop" alt="support" className="rounded-lg object-cover h-[156px] w-full" />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>
    </>
  )
}
