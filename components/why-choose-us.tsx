"use client"

import type React from "react"
import { motion } from "framer-motion"
import { RefreshCw, Brush, FileText } from "lucide-react"

const Card = ({
  icon: Icon,
  title,
  children,
  delay = 0,
}: {
  icon: React.ElementType
  title: string
  children: React.ReactNode
  delay?: number
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
    transition={{ duration: 0.5, delay }}
    className="rounded-[12px] p-10 bg-white/[0.03] transition-transform duration-300"
    style={{ border: "1px solid var(--color-border-cream-alpha)" }}
  >
    <div className="flex items-center gap-4">
      <span
        className="inline-flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: "var(--color-olive)" }}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5 text-white" />
      </span>
      <h3 className="text-[28px] font-semibold" style={{ color: "var(--color-cream)" }}>
        {title}
      </h3>
    </div>
    <p className="mt-4 text-[16px] leading-[1.6]" style={{ color: "#B8B8B8" }}>
      {children}
    </p>
  </motion.div>
)

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-choose-us" style={{ backgroundColor: "var(--color-dark)" }}>
      <div className="mx-auto max-w-[1400px] px-6 md:px-[120px] py-[60px] md:py-[100px]">
        <h2
          id="why-choose-us"
          className="text-[32px] md:text-[48px] font-bold mb-10 md:mb-14"
          style={{ color: "var(--color-cream)" }}
        >
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <Card icon={RefreshCw} title="Unmatched Experience">
            With 15 years in automation, we&apos;ve honed our skills to design and implement reliable, cutting-edge
            solutions. We don&apos;t just install smart devices; we craft intelligent ecosystems.
          </Card>
          <Card icon={Brush} title="Customized for You" delay={0.15}>
            We believe every home is different. NexOreHome crafts bespoke solutions to meet your specific requirements,
            seamlessly integrating with your existing decor and preferences.
          </Card>
          <Card icon={FileText} title="Unwavering Support" delay={0.3}>
            We understand that service and support are critical in automation. NexOreHome guarantees a response to
            customer inquiries within 48 hours, ensuring your peace of mind.
          </Card>
        </div>
      </div>
    </section>
  )
}
