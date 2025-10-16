"use client"

import { Phone, Mail } from "lucide-react"

export default function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden" aria-label="Call to action">
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, var(--color-dark-olive), var(--color-olive))",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1600px] px-6 py-24 text-center">
        <h2 className="font-bold text-balance" style={{ color: "var(--color-cream)", fontSize: 48 }}>
          Ready to Transform Your Space?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-pretty" style={{ color: "var(--color-cream)", fontSize: 20 }}>
          Schedule a free consultation and discover how NexOreHome can elevate your lifestyle.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <a
            href="/contact"
            className="rounded-md px-5 py-2.5 font-medium"
            style={{
              backgroundColor: "var(--color-cream)",
              color: "var(--color-dark-olive)",
            }}
          >
            Schedule Consultation
          </a>
          <a
            href="/products"
            className="rounded-md px-5 py-2.5 font-medium border"
            style={{
              borderColor: "var(--color-cream)",
              color: "var(--color-cream)",
            }}
          >
            View Packages
          </a>
        </div>
        <div className="mt-6 flex items-center justify-center gap-6 text-sm" style={{ color: "var(--color-cream)" }}>
          <span className="inline-flex items-center gap-2">
            <Phone size={16} /> +1 (555) 123-4567
          </span>
          <span className="inline-flex items-center gap-2">
            <Mail size={16} /> hello@nexorehome.com
          </span>
        </div>
      </div>
    </section>
  )
}
