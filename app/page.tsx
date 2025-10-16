import Navbar from "@/components/navbar"
import HomeHero from "@/components/home-hero"
import SecondaryHero from "@/components/secondary-hero"
import ProductShowcaseGrid from "@/components/product-showcase-grid"
import ProductsHoverShowcase from "@/components/products-hover-showcase"
import PartnersLogos from "@/components/partners-logos"
import WhyNexOreHome from "@/components/why-nexorehome"
import InteractiveTour from "@/components/interactive-tour"
import OneAppControl from "@/components/one-app-control"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export const metadata = {
  title: "NexOraHomes — Premium Home Automation",
  description: "Experience intelligent home automation with a refined cream and olive aesthetic.",
}

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section aria-label="Hero">
        <HomeHero />
      </section>
      <section aria-label="Secondary Hero">
        <SecondaryHero />
      </section>
      <section aria-label="Product Showcase">
        <ProductShowcaseGrid />
      </section>
      <section aria-label="Products Hover Showcase">
        <ProductsHoverShowcase />
      </section>
      <section aria-label="Integration Partners">
        <PartnersLogos />
      </section>
      <section aria-label="Why NexOraHomes">
        <WhyNexOreHome />
      </section>
      <section aria-label="Interactive Smart Home Tour">
        <InteractiveTour />
      </section>
      <section aria-label="One App, Total Control">
        <OneAppControl />
      </section>
      <Footer />
      <ScrollToTop />
    </main>
  )
}
