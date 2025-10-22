"use client"

"use client"
import { useState } from "react"

function BeforeAfter({ before, after, caption }: { before: string; after: string; caption: string }) {
  const [pos, setPos] = useState(50)
  return (
    <div className="w-full">
      <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: "16/9" }}>
        <img src={before || "/placeholder.svg"} alt="Before" className="absolute inset-0 h-full w-full object-cover" />
        <img
          src={after || "/placeholder.svg"}
          alt="After"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        />
        <input
          type="range"
          aria-label="Compare before and after"
          value={pos}
          onChange={(e) => setPos(Number.parseInt(e.target.value))}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-2/3"
        />
        <div
          className="absolute top-0 bottom-0"
          style={{ left: `${pos}%`, width: 2, backgroundColor: "var(--color-olive)", transform: "translateX(-1px)" }}
          aria-hidden="true"
        />
        <span
          className="absolute left-3 top-3 text-xs font-semibold px-2 py-1 rounded"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", color: "var(--color-cream)" }}
        >
          BEFORE
        </span>
        <span
          className="absolute right-3 top-3 text-xs font-semibold px-2 py-1 rounded"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", color: "var(--color-cream)" }}
        >
          AFTER
        </span>
      </div>
      <p className="mt-3 text-center" style={{ color: "#333" }}>
        {caption}
      </p>
    </div>
  )
}

export default function BeforeAfterSliders() {
  return (
    <section style={{ backgroundColor: "var(--color-cream-2)" }} className="py-20">
      <div className="container mx-auto px-6 max-w-[1600px]">
        <h2 className="text-center font-bold mb-2" style={{ color: "#1f1f1f", fontSize: 48 }}>
          Transformation Stories
        </h2>
        <p className="text-center mb-10" style={{ color: "#333", fontSize: 18 }}>
          See how we revolutionize spaces with intelligent automation
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BeforeAfter
            before="/dated-living-room.jpg"
            after="/modern-smart-living-room-cream-olive.jpg"
            caption="Complete Smart Home Retrofit - Heritage Home, Palm Valley"
          />
          <BeforeAfter
            before="/traditional-kitchen.png"
            after="/smart-kitchen-cream-olive.jpg"
            caption="Smart Kitchen Integration - Suburban Family Home"
          />
          <BeforeAfter
            before="/plain-bedroom.jpg"
            after="/luxury-smart-bedroom-cream-olive.jpg"
            caption="Master Suite Automation - Downtown Loft"
          />
        </div>
      </div>
    </section>
  )
}
