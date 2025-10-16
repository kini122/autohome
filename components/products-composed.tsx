"use client"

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
    desc: "Protect what matters most with our comprehensive security solutions. Our integrated systems feature AI-powered cameras with facial recognition, smart door locks with remote access, motion sensors, and 24/7 monitoring capabilities. Receive instant alerts, view live feeds from anywhere, and grant temporary access to guests—all from your smartphone. Experience peace of mind knowing your home is always protected by intelligent, proactive security.",
    image: "/images/products/security.jpg",
    imageLeft: false,
  },
  {
    key: "climate",
    title: "Smart Climate Control",
    subtitle: "Comfort at Your Command",
    desc: "Maintain the perfect temperature year-round with our intelligent HVAC automation. Our smart climate control systems learn your preferences, adjust to weather conditions, and optimize energy usage automatically. Create temperature zones for different rooms, schedule routines, and control everything remotely. Reduce energy bills by up to 30% while enjoying superior comfort tailored to your lifestyle.",
    image: "/images/products/climate.jpg",
    imageLeft: true,
  },
  {
    key: "ambience",
    title: "Smart Ambience Lights",
    subtitle: "Lighting That Adapts to You",
    desc: "Create the perfect mood for every moment with dynamic ambient lighting. Our color-changing LED systems offer millions of color combinations, adjustable brightness, and synchronized effects that can transform any space. Whether you want energizing morning light, focused work illumination, or relaxing evening hues, our ambience lighting responds to your lifestyle. Integrate with music, movies, and smart routines for an immersive experience.",
    image: "/images/products/ambience.jpg",
    imageLeft: false,
  },
  {
    key: "cinema",
    title: "Home Cinema",
    subtitle: "Immerse Yourself In Entertainment",
    desc: "Transform your living space into a professional theater experience. Our home cinema automation integrates projectors or large displays, surround sound systems, automated blackout curtains, and smart lighting that dims perfectly when your movie starts. Control everything with a single button—lights fade, curtains close, and your entertainment system springs to life.",
    image: "/images/products/cinema.jpg",
    imageLeft: true,
  },
  {
    key: "gate",
    title: "Smart Motorized Gate",
    subtitle: "Security Meets Automation",
    desc: "Welcome yourself home with intelligent gate automation that combines security and convenience. Control via smartphone, key fob, or voice command. Features include automatic opening when you approach, scheduled access, temporary guest codes, and integrated security cameras. Sensors ensure safe operation with weather-resistant construction.",
    image: "/images/products/gate.jpg",
    imageLeft: false,
  },
  {
    key: "skylight",
    title: "Motorized Skylight Blinds",
    subtitle: "Outdoor Living, Elevated",
    desc: "Control natural light from above with automated skylight blind systems. Perfect for atriums and rooms with high ceiling windows. Schedule to open with sunrise, close during peak heat, or auto-close during storms via integrated weather sensors. Choose blackout, solar, or translucent fabrics.",
    image: "/images/products/skylight.jpg",
    imageLeft: true,
  },
]

export default function ProductsComposed() {
  return (
    <section className="relative bg-nex-dark text-nex-cream">
      <ProductsHero />
      <SocialSidebar />
      {sections.map((s) => (
        <ProductSection
          key={s.key}
          title={s.title}
          subtitle={s.subtitle}
          desc={s.desc}
          imageSrc={s.image}
          imageLeft={s.imageLeft}
        />
      ))}
    </section>
  )
}
