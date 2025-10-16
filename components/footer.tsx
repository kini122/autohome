'use client'

import { useState, useEffect } from 'react'
import { Heart, ChevronUp, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [email, setEmail] = useState('')
  const [emailSuccess, setEmailSuccess] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setEmailSuccess(true)
      setEmail('')
      setTimeout(() => setEmailSuccess(false), 2000)
    }
  }

  return (
    <footer className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF7F0] to-[#F5F1E8] animate-pulse opacity-50" />

      {/* Wave shape at top */}
      <div className="relative">
        <svg
          className="w-full h-24 text-[#F5F1E8] dark:text-[#1a1a1a]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 Q300,80 600,60 T1200,40 L1200,0 L0,0 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Main footer content */}
      <div className="relative z-10 bg-gradient-to-b from-[#FAF7F0] via-[#F5F1E8] to-[#FAF7F0] px-4 py-16 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-[#6B8E23] opacity-5 blur-3xl" />
        <div className="absolute bottom-32 left-10 w-40 h-40 rounded-full bg-[#556B2F] opacity-5 blur-3xl" />

        {/* Subtle grain texture overlay */}
        <div className={"absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><filter id=\"noise\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" /><feColorMatrix type=\"saturate\" values=\"0\"/></filter><rect width=\"100\" height=\"100\" filter=\"url(%23noise)\" /></svg>')]"} />

        <div className="relative z-20 mx-auto max-w-7xl">
          {/* Newsletter Section */}
          <div className="mb-16 rounded-2xl bg-white dark:bg-slate-800 p-8 shadow-lg border border-[#6B8E23]/10">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h3 className="text-2xl font-bold text-[#556B2F] dark:text-[#FAF7F0]">
                  Stay Connected
                </h3>
                <p className="mt-2 text-[#556B2F] text-opacity-75 dark:text-[#F5F1E8]">
                  Subscribe to our newsletter for sustainable living tips and exclusive updates.
                </p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-[#556B2F] focus:border-[#6B8E23] focus:ring-[#6B8E23] placeholder:text-[#556B2F] placeholder:text-opacity-50 dark:bg-slate-700 dark:text-white dark:border-[#6B8E23]/30"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-[#556B2F] hover:bg-[#6B8E23] text-white hover:shadow-lg hover:shadow-[#6B8E23]/30 transition-all duration-300 transform hover:scale-105"
                >
                  <Mail className="w-4 h-4" />
                </Button>
              </form>
              {emailSuccess && (
                <div className="col-span-full text-sm text-green-600 dark:text-green-400 animate-fade-in">
                  ✓ Thank you for subscribing!
                </div>
              )}
            </div>
          </div>

          {/* Divider with decorative elements */}
          <div className="relative my-12 flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-[#556B2F]/0 via-[#556B2F]/20 to-[#556B2F]/0" />
            <div className="w-8 h-8 rounded-full bg-[#6B8E23] opacity-10" />
            <div className="flex-1 h-px bg-gradient-to-r from-[#556B2F]/0 via-[#556B2F]/20 to-[#556B2F]/0" />
          </div>

          {/* Main grid section */}
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Company info */}
            <div className="lg:col-span-1">
              <h4 className="text-lg font-bold text-[#556B2F] dark:text-[#FAF7F0]">
                NexOreHome
              </h4>
              <p className="mt-3 text-sm text-[#556B2F] text-opacity-75 dark:text-[#F5F1E8]">
                Sustainable Living, Thoughtfully Designed
              </p>
              <p className="mt-2 text-xs text-[#556B2F] text-opacity-60 dark:text-[#F5F1E8] dark:text-opacity-60">
                Premium sustainable home solutions that combine modern technology with ecological responsibility.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h5 className="text-sm font-bold text-[#556B2F] dark:text-[#FAF7F0] uppercase tracking-wider">
                Quick Links
              </h5>
              <ul className="mt-4 grid gap-3">
                {[
                  { name: 'Products', href: '/products' },
                  { name: 'About', href: '/about' },
                  { name: 'Gallery', href: '/gallery' },
                  { name: 'Contact', href: '/contact' },
                ].map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group relative text-sm text-[#556B2F] text-opacity-70 dark:text-[#F5F1E8] transition-all duration-300 hover:text-[#6B8E23] dark:hover:text-[#6B8E23]"
                    >
                      <span className="relative">
                        {link.name}
                        <span className="absolute bottom-0 left-0 w-0 h-px bg-[#6B8E23] transition-all duration-300 group-hover:w-full" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h5 className="text-sm font-bold text-[#556B2F] dark:text-[#FAF7F0] uppercase tracking-wider">
                Follow Us
              </h5>
              <ul className="mt-4 grid gap-3">
                {[
                  { name: 'LinkedIn', href: '#' },
                  { name: 'Instagram', href: '#' },
                  { name: 'Facebook', href: '#' },
                ].map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-[#556B2F] text-opacity-70 dark:text-[#F5F1E8] transition-all duration-300 hover:text-[#6B8E23] dark:hover:text-[#6B8E23]"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#6B8E23] bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 transform group-hover:rotate-12" />
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h5 className="text-sm font-bold text-[#556B2F] dark:text-[#FAF7F0] uppercase tracking-wider">
                Get In Touch
              </h5>
              <ul className="mt-4 grid gap-3 text-sm text-[#556B2F] text-opacity-70 dark:text-[#F5F1E8]">
                <li>Email: hello@nexorehome.com</li>
                <li>Phone: +1 (555) 123-4567</li>
                <li>Address: San Francisco, CA</li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="relative my-10 h-px bg-gradient-to-r from-[#556B2F]/0 via-[#556B2F]/20 to-[#556B2F]/0" />

          {/* Footer bottom */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-[#556B2F] text-opacity-70 dark:text-[#F5F1E8]">
              <span>© {new Date().getFullYear()} NexOreHome. All rights reserved.</span>
              <span className="flex items-center gap-1">
                Made with <Heart className="w-4 h-4 fill-[#6B8E23] text-[#6B8E23]" /> for sustainable living
              </span>
            </div>
            <div className="flex gap-4 text-sm">
              <a href="#" className="text-[#556B2F] text-opacity-70 hover:text-[#6B8E23] dark:text-[#F5F1E8] transition-colors">
                Privacy
              </a>
              <a href="#" className="text-[#556B2F] text-opacity-70 hover:text-[#6B8E23] dark:text-[#F5F1E8] transition-colors">
                Terms
              </a>
              <a href="#" className="text-[#556B2F] text-opacity-70 hover:text-[#6B8E23] dark:text-[#F5F1E8] transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 p-3 bg-[#556B2F] hover:bg-[#6B8E23] text-white rounded-full shadow-lg shadow-[#6B8E23]/30 transition-all duration-300 transform hover:scale-110 hover:shadow-xl animate-fade-in"
          aria-label="Back to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}

      {/* Floating decorative element */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </footer>
  )
}
