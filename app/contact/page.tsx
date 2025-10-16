import Navbar from "@/components/navbar"
import Breadcrumbs from "@/components/breadcrumbs"
import Contact from "@/components/contact-form"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export const metadata = {
  title: "Contact — NexOreHome",
  description: "Schedule a consultation or request a demo of our smart home solutions.",
}

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <Breadcrumbs />
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  )
}
