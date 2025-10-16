"use client"

import { motion } from "framer-motion"
import ProductsHero from "./products-hero"
import ProductSection from "./product-section"
import SocialSidebar from "./social-sidebar"

const sections = [
  {
    key: "lighting",
    title: "Lighting Automation",
    subtitle: "Set The Perfect Ambiance For Any Activity",
    desc: "Transform your space with intelligent lighting solutions that respond to your needs. Our smart lighting systems allow you to create custom scenes, adjust brightness and color temperature, and schedule automated routines. Whether you're hosting dinner, watching movies, or winding down for the night, achieve the perfect ambiance with a single tap or voice command.",
    image: "/images/products/lighting.jpg",
    imageLeft: false,
  },
  {
    key: "curtains",
    title: "Curtain/Blind Automation",
    subtitle: "Wake Up To Natural Light - Effortlessly",
    desc: "Experience the luxury of automated window treatments that work in harmony with your daily routine. Our motorized curtain and blind systems can be scheduled to open with the sunrise, close for privacy, or adjust throughout the day to optimize natural light and energy efficiency. Control everything from your smartphone or integrate with your smart home system for seamless automation.",
    image: "/images/products/curtains.jpg",
    imageLeft: true,
  },
  {
    key: "security",
    title: "Safety and Security",
    subtitle: "Secure Your Home, Enable Your Life",
    desc: "Protect what matters most with our comprehensive security solutions. Our integrated systems feature AI-powered cameras with facial recognition, smart door locks with remote access, motion sensors, and 24/7 monitoring capabilities. Receive instant alerts, view live feeds from anywhere, and grant temporary access to guests—all from your smartphone.",
    image: "/images/products/security.jpg",
    imageLeft: false,
  },
  {
    key: "climate",
    title: "Smart Climate Control",
    subtitle: "Comfort at Your Command",
    desc: "Maintain the perfect temperature year-round with our intelligent HVAC automation. Our smart climate control systems learn your preferences, adjust to weather conditions, and optimize energy usage automatically. Create temperature zones, schedule routines, and control everything remotely to reduce energy bills by up to 30%.",
    image: "/images/products/climate.jpg",
    imageLeft: true,
  },
  {
    key: "ambience",
    title: "Smart Ambience Lights",
    subtitle: "Lighting That Adapts to You",
    desc: "Create the perfect mood with dynamic ambient lighting. Our color-changing LED systems offer millions of combinations, adjustable brightness, and synchronized effects. Integrate with music, movies, and smart routines for an immersive experience tailored to every moment.",
    image: "/images/products/ambience.jpg",
    imageLeft: false,
  },
  {
    key: "cinema",
    title: "Home Cinema",
    subtitle: "Immerse Yourself In Entertainment",
    desc: "Transform your living space into a professional theater. Integrate displays, surround sound, automated blackout curtains, and lighting that dims perfectly as your movie starts. One button sets the scene—perfect for movies, gaming, and streaming.",
    image: "/images/products/cinema.jpg",
    imageLeft: true,
  },
  {
    key: "gate",
    title: "Smart Motorized Gate",
    subtitle: "Security Meets Automation",
    desc: "Welcome yourself home with intelligent gate automation controlled via smartphone, key fob, or voice. Features include approach detection, scheduled access, guest codes, and integrated cameras—built for safety and reliability in all conditions.",
    image: "/images/products/gate.jpg",
    imageLeft: false,
  },
  {
    key: "skylight",
    title: "Motorized Skylight Blinds",
    subtitle: "Outdoor Living, Elevated",
    desc: "Control natural light from above with automated skylight blinds. Perfect for atriums and high windows—schedule to open at sunrise, close during heat, and auto-close in storms via weather sensors. Choose fabrics to manage light and temperature.",
    image: "/images/products/skylight.jpg",
    imageLeft: true,
  },
]

export default function ProductsPage() {
  return (
    <main className="relative bg-nex-dark text-nex-cream">
      <ProductsHero />
      <SocialSidebar />
      <section id="sections" className="w-full">
        {sections.map((s, idx) => (
          <motion.div
            key={s.key}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <ProductSection
              title={s.title}
              subtitle={s.subtitle}
              desc={s.desc}
              imageSrc={s.image}
              imageLeft={s.imageLeft}
            />
          </motion.div>
        ))}
      </section>
    </main>
  )
}
