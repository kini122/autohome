"use client"

import { Star } from "lucide-react"

type Testimonial = { photo: string; quote: string; author: string }
const data: Testimonial[] = [
  {
    photo: "/luxury-living-room.png",
    quote:
      "“NexOreHome transformed our villa into a futuristic sanctuary. The seamless automation has elevated our daily living experience beyond expectations.”",
    author: "Sarah & Michael, Palm Gardens Villa",
  },
  {
    photo: "/modern-kitchen.png",
    quote:
      "“The smart kitchen integration is incredible. From voice-controlled appliances to automated lighting, cooking has never been this enjoyable.”",
    author: "Jennifer Rodriguez, Penthouse Suite",
  },
  {
    photo: "/cozy-home-office.png",
    quote:
      "“As someone who works from home, the intelligent lighting and climate control have dramatically improved my productivity and comfort.”",
    author: "David Chen, Urban Loft",
  },
]

export default function TestimonialsGrid() {
  return (
    <section style={{ backgroundColor: "var(--color-bg-dark)" }} className="py-20">
      <div className="container mx-auto px-6 max-w-[1600px]">
        <h2 className="text-center font-bold mb-12" style={{ color: "var(--color-cream)", fontSize: 48 }}>
          What Our Clients Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((t, idx) => (
            <figure
              key={idx}
              className="rounded-xl overflow-hidden"
              style={{ backgroundColor: "var(--color-card-dark)" }}
            >
              <img
                src={t.photo || "/placeholder.svg"}
                alt="Project photo"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
              />
              <div className="p-8">
                <blockquote className="italic text-lg mb-4" style={{ color: "var(--color-cream)" }}>
                  {t.quote}
                </blockquote>
                <figcaption className="text-sm mb-4" style={{ color: "var(--color-text-gray)" }}>
                  {t.author}
                </figcaption>
                <div className="flex gap-1" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} style={{ color: "var(--color-olive)" }} />
                  ))}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
