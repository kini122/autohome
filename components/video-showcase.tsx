"use client"

"use client"
import { Play } from "lucide-react"
import { useState } from "react"

export default function VideoShowcase() {
  const [open, setOpen] = useState(false)
  return (
    <section style={{ backgroundColor: "var(--color-cream-2)" }} className="py-20">
      <div className="container mx-auto px-6 max-w-[1600px] text-center">
        <h2 className="font-bold mb-8" style={{ color: "#1f1f1f", fontSize: 48 }}>
          See NexOreHome in Action
        </h2>
        <div className="mx-auto max-w-5xl relative rounded-xl overflow-hidden">
          <img
            src="/smart-home-video-still.jpg"
            alt="Video thumbnail"
            className="w-full aspect-video object-cover"
            loading="lazy"
          />
          <button
            onClick={() => setOpen(true)}
            className="absolute inset-0 grid place-items-center"
            aria-label="Play video"
          >
            <span
              className="h-20 w-20 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "var(--color-olive)" }}
            >
              <Play size={34} style={{ color: "var(--color-cream)" }} />
            </span>
          </button>
        </div>
        {open && (
          <div
            className="fixed inset-0 z-50 grid place-items-center"
            style={{ backgroundColor: "rgba(0,0,0,0.9)" }}
            role="dialog"
            aria-modal="true"
          >
            <div className="w-[90vw] max-w-5xl">
              <video controls autoPlay className="w-full rounded-xl">
                <source src="/videos/sample.mp4" type="video/mp4" />
              </video>
            </div>
            <button
              className="mt-6 px-4 py-2 rounded-md"
              onClick={() => setOpen(false)}
              style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
