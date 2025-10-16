import Navbar from "@/components/navbar"
import Breadcrumbs from "@/components/breadcrumbs"
import AboutHero from "@/components/about-hero"
import CompanyIntro from "@/components/company-intro"
import ShowcaseImages from "@/components/showcase-images"
import WhyChooseUs from "@/components/why-choose-us"
import VisionMission from "@/components/vision-mission"
import SocialSidebarRight from "@/components/social-sidebar-right"
import Footer from "@/components/footer"
import ScrollToTop from "@/components/scroll-to-top"

export const metadata = {
  title: "About — NexOreHome",
  description: "Pioneering smart living since 2015 with elegant, integrated automation solutions.",
}

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <div className="relative">
        <div className="relative h-[40svh] w-full">
          {/* rebuild About page using new composed sections and keep the footer as-is */}
          <AboutHero />
          <SocialSidebarRight />
          <CompanyIntro />
          <ShowcaseImages />
          <WhyChooseUs />
          <VisionMission />
        </div>
        <Breadcrumbs />
        <Footer />
      </div>
      {/* <About /> */}
      {/* <section className="mx-auto max-w-7xl px-4 pb-20">
        <h2 className="text-2xl font-semibold">Mission, Vision, Values</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { title: "Mission", desc: "To revolutionize modern living through intelligent automation." },
            { title: "Vision", desc: "A world where every home is smart, sustainable, and secure." },
            { title: "Values", desc: "Innovation, Excellence, Sustainability, Customer-Centricity." },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border bg-card p-6">
              <h3 className="text-lg font-medium">{c.title}</h3>
              <p className="mt-2 text-sm text-foreground/80">{c.desc}</p>
            </div>
          ))}
        </div>
      </section> */}
      
      <ScrollToTop />
      

    </main>
  )
}
