"use client"

"use client"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect } from "react"

type LightboxImage = { src: string; alt: string; title?: string; location?: string }

export default function LightboxModal({
  open,
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  open: boolean
  images: LightboxImage[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onClose, onPrev, onNext])

  if (!open) return null
  const img = images[index]
  return (
    <div className="fixed inset-0 z-50" style={{ backgroundColor: "rgba(0,0,0,0.95)" }} aria-modal="true" role="dialog">
      <button
        className="absolute top-4 right-4 p-2 rounded-full"
        aria-label="Close"
        onClick={onClose}
        style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "var(--color-cream)" }}
      >
        <X />
      </button>
      <div className="h-full w-full flex items-center justify-center px-6">
        <button
          className="mr-4 p-3 rounded-full"
          aria-label="Previous image"
          onClick={onPrev}
          style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
        >
          <ChevronLeft />
        </button>
        <img src={img.src || "/placeholder.svg"} alt={img.alt} className="max-h-[80vh] max-w-[70vw] object-contain" />
        <button
          className="ml-4 p-3 rounded-full"
          aria-label="Next image"
          onClick={onNext}
          style={{ backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}
