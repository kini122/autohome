import Navbar from "@/components/navbar"
import Breadcrumbs from "@/components/breadcrumbs"
import GalleryCarousel from "@/components/gallery-carousel"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"
import GalleryPageContent from "@/components/gallery-page-content"

export const metadata = {
  title: "Gallery — NexOreHome",
  description: "Explore our portfolio of intelligent living spaces where technology meets elegance.",
}

export default function GalleryPage() {
  return (
    <main>
      <Navbar />
      <Breadcrumbs />
      <section className="mx-auto max-w-7xl px-4 pt-6 hidden">
        <h1 className="text-3xl font-semibold">Inspired Installations</h1>
        <p className="mt-2 text-foreground/80">Explore our featured projects and curated gallery.</p>
      </section>
      <GalleryCarousel />
      <GalleryPageContent />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
