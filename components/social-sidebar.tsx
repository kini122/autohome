"use client"

import { Linkedin, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react"

const links = [
  { href: "#", label: "LinkedIn", Icon: Linkedin },
  { href: "#", label: "Facebook", Icon: Facebook },
  { href: "#", label: "Instagram", Icon: Instagram },
  { href: "#", label: "YouTube", Icon: Youtube },
  { href: "#", label: "WhatsApp", Icon: MessageCircle },
]

export default function SocialSidebar() {
  return (
    <aside className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 md:block" aria-label="Social media links">
      <ul className="flex flex-col items-center gap-3">
        {links.map(({ href, label, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-nex-olive text-nex-cream shadow-lg transition-transform duration-200 hover:scale-[1.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
