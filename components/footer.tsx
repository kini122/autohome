export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <h4 className="font-semibold">NexOreHome</h4>
            <p className="mt-2 text-sm text-foreground/80">
              Premium home automation solutions that elevate everyday living.
            </p>
          </div>
          <div>
            <h5 className="text-sm font-semibold">Quick Links</h5>
            <ul className="mt-2 grid gap-1 text-sm">
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="/products">
                  Products
                </a>
              </li>
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="/about">
                  About
                </a>
              </li>
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="/gallery">
                  Gallery
                </a>
              </li>
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="/contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-sm font-semibold">Follow</h5>
            <ul className="mt-2 grid gap-1 text-sm">
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="#">
                  LinkedIn
                </a>
              </li>
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="#">
                  Instagram
                </a>
              </li>
              <li>
                <a className="text-foreground/80 hover:text-foreground" href="#">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-sm text-foreground/70">
          © {new Date().getFullYear()} NexOreHome. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
