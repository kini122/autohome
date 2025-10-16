"use client"

import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "@/components/ui/animated-slideshow"

const PRODUCTS = [
  {
    id: "lighting",
    title: "Lighting Automation",
    imageUrl:
      "https://cdn.builder.io/api/v1/image/assets%2F1de51d5462a249b98efb37df803b082a%2Fecaa11ff52314a0192c9aad935ee951c",
  },
  {
    id: "security",
    title: "Safety & Security",
    imageUrl:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2487&auto=format&fit=crop",
  },
  {
    id: "climate",
    title: "Smart Climate",
    imageUrl:
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=2487&auto=format&fit=crop",
  },
  {
    id: "entertainment",
    title: "Entertainment",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2487&auto=format&fit=crop",
  },
  {
    id: "automation",
    title: "Full Automation",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2487&auto=format&fit=crop",
  },
]

export default function ProductsHoverShowcase() {
  return (
    <HoverSlider className="min-h-svh place-content-center px-6 py-20 md:px-12 bg-gradient-to-b from-[#FAF7F0] to-[#F5F1E8] text-[#556B2F] dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 dark:text-[#FAF7F0]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h3 className="mb-2 text-xs font-medium uppercase tracking-widest text-[#6B8E23]">
            / Smart Home Solutions
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Explore Our Product Range
          </h2>
          <p className="mt-4 text-lg text-[#556B2F] text-opacity-70 dark:text-[#F5F1E8] dark:text-opacity-75">
            From intelligent lighting to complete home automation — discover how
            NexOreHome transforms your living space
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Product Titles */}
          <div className="flex flex-col space-y-6 md:space-y-8 w-full lg:w-auto">
            {PRODUCTS.map((product, index) => (
              <TextStaggerHover
                key={product.title}
                index={index}
                className="cursor-pointer text-3xl md:text-4xl font-bold uppercase tracking-tighter transition-colors hover:text-[#6B8E23]"
                text={product.title}
              />
            ))}
          </div>

          {/* Product Images */}
          <div className="w-full lg:w-auto">
            <HoverSliderImageWrap className="w-full max-w-2xl h-auto md:h-96 lg:h-[450px] rounded-2xl overflow-hidden shadow-2xl">
              {PRODUCTS.map((product, index) => (
                <div key={product.id} className="w-full h-full">
                  <HoverSliderImage
                    index={index}
                    imageUrl={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </HoverSliderImageWrap>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-16 pt-12 border-t border-[#556B2F] border-opacity-20">
          <p className="text-center text-sm text-[#556B2F] text-opacity-60 dark:text-[#F5F1E8] dark:text-opacity-60">
            Hover over the product names to explore. Built with sustainability
            and smart living in mind.
          </p>
        </div>
      </div>
    </HoverSlider>
  )
}
