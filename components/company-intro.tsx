"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

function TriggerWithArrow({ children, open }: { children: React.ReactNode; open: boolean }) {
  return (
    <div className="flex items-center justify-between w-full">
      <span style={{ color: "var(--color-cream)" }}>{children}</span>
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-full"
        style={{ backgroundColor: "var(--color-olive)" }}
      >
        <ChevronRight
          className="h-4 w-4 text-white transition-transform duration-300"
          style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
        />
      </span>
    </div>
  )
}

export default function CompanyIntro() {
  const [openItem, setOpenItem] = useState<string | undefined>("item-1")

  return (
    <section
      className="text-[var(--color-cream)]"
      style={{ backgroundColor: "var(--color-dark)" }}
      aria-labelledby="company-intro-heading"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-[120px] py-[60px] md:py-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16 items-start">
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 id="company-intro-heading" className="text-[36px] leading-[1.4] font-normal text-pretty">
              <span className="font-normal">With NexOreHome,</span> you&apos;re not just investing in{" "}
              <span className="font-semibold">smart technology</span>; you&apos;re investing in a{" "}
              <span className="font-semibold">better way of living.</span>
            </h2>
          </motion.div>

          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Accordion
              type="single"
              collapsible
              value={openItem}
              onValueChange={(v) => setOpenItem(v as string)}
              className="w-full"
            >
              <AccordionItem
                value="item-1"
                className="border-b py-6"
                style={{ borderColor: "var(--color-border-cream-alpha)" }}
              >
                <AccordionTrigger className="hover:no-underline">
                  <TriggerWithArrow open={openItem === "item-1"}>
                    <span className="text-lg md:text-xl">Expertise in Automation</span>
                  </TriggerWithArrow>
                </AccordionTrigger>
                <AccordionContent className="pt-3 text-[16px] leading-[1.6]" style={{ color: "#B8B8B8" }}>
                  NexOreHome isn&apos;t just another smart home company; we&apos;re a team of automation veterans with a
                  passion for creating ecosystems that truly work. For over 15 years, we&apos;ve engineered solutions
                  for factory and machine automation, bringing our expertise in precision and reliability. Now,
                  we&apos;re bringing that same level of excellence to your home.
                </AccordionContent>
                {openItem === "item-1" ? (
                  <div className="mt-6 h-[3px]" style={{ backgroundColor: "var(--color-olive)" }} />
                ) : null}
              </AccordionItem>

              <AccordionItem
                value="item-2"
                className="border-b py-6"
                style={{ borderColor: "var(--color-border-cream-alpha)" }}
              >
                <AccordionTrigger className="hover:no-underline">
                  <TriggerWithArrow open={openItem === "item-2"}>
                    <span className="text-lg md:text-xl">Mission for Convenience</span>
                  </TriggerWithArrow>
                </AccordionTrigger>
                <AccordionContent className="pt-3 text-[16px] leading-[1.6]" style={{ color: "#B8B8B8" }}>
                  We build systems that simplify your life—streamlined, intuitive, and dependable—so your home works for
                  you.
                </AccordionContent>
                {openItem === "item-2" ? (
                  <div className="mt-6 h-[3px]" style={{ backgroundColor: "var(--color-olive)" }} />
                ) : null}
              </AccordionItem>

              <AccordionItem
                value="item-3"
                className="border-b py-6"
                style={{ borderColor: "var(--color-border-cream-alpha)" }}
              >
                <AccordionTrigger className="hover:no-underline">
                  <TriggerWithArrow open={openItem === "item-3"}>
                    <span className="text-lg md:text-xl">Simplifying Technology</span>
                  </TriggerWithArrow>
                </AccordionTrigger>
                <AccordionContent className="pt-3 text-[16px] leading-[1.6]" style={{ color: "#B8B8B8" }}>
                  We make advanced automation feel effortless—clean interfaces, clear controls, and solutions that fade
                  into your daily routine.
                </AccordionContent>
                {openItem === "item-3" ? (
                  <div className="mt-6 h-[3px]" style={{ backgroundColor: "var(--color-olive)" }} />
                ) : null}
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
