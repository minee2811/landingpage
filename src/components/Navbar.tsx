import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../data/content'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100/80 bg-[#FFFBF7]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-stone-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-pink-600 text-sm font-bold text-white shadow-sm shadow-rose-500/30">
            L
          </span>
          <span>
            Láng <span className="font-semibold text-rose-600">- Tiệm sữa chua</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 transition hover:text-rose-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.ctaPrimary.href}
            className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-600/25 transition hover:bg-rose-700"
          >
            {siteConfig.ctaPrimary.label}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Mở menu"
          className="rounded-full p-2 text-stone-600 hover:bg-rose-50 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-rose-100 bg-[#FFFBF7] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2.5">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-stone-700 hover:bg-rose-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.ctaPrimary.href}
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-rose-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {siteConfig.ctaPrimary.label}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
