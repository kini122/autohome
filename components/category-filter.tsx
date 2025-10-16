"use client"

type Props = { active: string; onChange: (v: string) => void }

const CATEGORIES = ["All Projects", "Residential", "Commercial", "Outdoor Spaces", "Luxury Villas", "Retrofit Projects"]

export default function CategoryFilter({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="px-5 py-2 rounded-[24px] text-sm font-medium transition"
            style={
              isActive
                ? { backgroundColor: "var(--color-olive)", color: "var(--color-cream)" }
                : { border: "1px solid var(--color-olive)", color: "var(--color-bg-dark)" }
            }
            aria-pressed={isActive}
            aria-label={`Filter ${cat}`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
