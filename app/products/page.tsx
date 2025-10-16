import Navbar from "@/components/navbar"
import Breadcrumbs from "@/components/breadcrumbs"
import ProductsComposed from "@/components/products-composed"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export const metadata = {
  title: "Products — NexOraHomes",
  description: "Explore our intelligent solutions across lighting, climate, security, and more.",
}

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <Breadcrumbs />
      <ProductsComposed />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
