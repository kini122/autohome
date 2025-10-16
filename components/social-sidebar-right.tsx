"use client"

import { Facebook, Linkedin, Instagram, MessageCircle, Mail } from "lucide-react"

const items = [
  { name: "Facebook", href: "#", bg: "#3b5998", Icon: Facebook },
  { name: "LinkedIn", href: "#", bg: "#0077b5", Icon: Linkedin },
  { name: "Instagram", href: "#", bg: "#E4405F", Icon: Instagram },
  { name: "Messenger", href: "#", bg: "#0084FF", Icon: MessageCircle },
  { name: "Email", href: "mailto:info@nexorehome.com", bg: "var(--color-dark-olive)", Icon: Mail },
]

export default function SocialSidebarRight() {
  return (
    <aside aria-label="Social links" className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden md:block">
      <ul className="flex flex-col gap-3">
        {items.map(({ name, href, bg, Icon }) => (
          <li key={name}>
            <a
              href={href}
              aria-label={name}
              className="block h-12 w-12 rounded-full transition-transform duration-200 hover:scale-110"
              style={{ backgroundColor: bg }}
            >
              <span className="sr-only">{name}</span>
              <div className="flex h-12 w-12 items-center justify-center">
                <Icon className="h-6 w-6 text-white" />
              </div>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
