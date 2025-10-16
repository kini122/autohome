"use client"

import { Star } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"

const items = [
  {
    name: "Ava Thompson",
    location: "Palm Beach, FL",
    quote: "NexOreHome transformed our villa into a futuristic sanctuary. The automation is seamless!",
  },
  {
    name: "Liam Rodriguez",
    location: "Los Gatos, CA",
    quote: "From lighting to security, everything just works. Incredible experience.",
  },
  {
    name: "Sophia Kim",
    location: "New York, NY",
    quote: "Elegant design, powerful tech. Our home has never felt smarter.",
  },
]

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">What Our Clients Say</h2>
        <p className="mt-3 text-foreground/80">Real stories from satisfied homeowners.</p>
      </div>

      <div className="mt-8">
        <Swiper autoplay={{ delay: 5000 }} loop>
          {items.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="mx-auto max-w-3xl rounded-xl border bg-card p-8 text-center shadow-sm">
                <div className="mb-2 inline-flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-pretty text-lg leading-relaxed text-foreground/90">“{t.quote}”</blockquote>
                <div className="mt-3 text-sm text-foreground/70">
                  {t.name} — {t.location}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
