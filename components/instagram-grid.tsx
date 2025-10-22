"use client"

export default function InstagramGrid() {
  const posts = [
    { src: "/images/gallery/1.jpg", alt: "Warm living room at sunset" },
    { src: "/images/gallery/2.jpg", alt: "Cozy kitchen with warm lighting" },
    { src: "/images/gallery/3.jpg", alt: "Ambient hallway lights" },
    { src: "/images/gallery/4.jpg", alt: "Soft-lit bedroom scene" },
    { src: "/images/gallery/5.jpg", alt: "Golden hour dining area" },
    { src: "/images/gallery/6.jpg", alt: "Warm-toned modern lounge" },
    { src: "/images/gallery/7.jpg", alt: "Evening patio ambience" },
    { src: "/images/gallery/8.jpg", alt: "Warm-lit office workspace" },
    { src: "/images/gallery/9.jpg", alt: "Cozy reading nook lighting" },
  ]
  return (
    <section style={{ backgroundColor: "var(--color-bg-dark)" }} className="py-16">
      <div className="container mx-auto px-6 max-w-[1600px]">
        <div className="text-center mb-8">
          <h3 className="text-[36px] font-bold" style={{ color: "var(--color-cream)" }}>
            Follow Our Journey
          </h3>
          <p className="text-lg" style={{ color: "var(--color-olive)" }}>
            @NexOreHome on Instagram
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {posts.map((p, idx) => (
            <div key={idx} className="relative group">
              <img
                src={p.src || "/placeholder.svg"}
                alt={p.alt || "Instagram post"}
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity grid place-items-center"
                style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
              >
                <span className="text-sm" style={{ color: "var(--color-cream)" }}>
                  ♥ 1.2k • 💬 140
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-block px-5 py-2 rounded-md"
            style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
          >
            Follow Us
          </a>
        </div>
      </div>
    </section>
  )
}
