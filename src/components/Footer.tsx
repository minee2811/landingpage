import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteConfig } from '../data/content'

export function Footer() {
  const { contact, brandName, tagline } = siteConfig

  return (
    <footer id="contact" className="bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-[2rem] bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 p-8 text-white shadow-xl sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold sm:text-3xl">{contact.title}</h2>
              <p className="mt-2.5 text-sm text-rose-100 sm:text-base">{contact.description}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-rose-700 shadow-sm transition hover:bg-rose-50"
              >
                <Phone className="h-4 w-4" />
                Gọi {contact.phone}
              </a>
              <a
                href={contact.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                Nhắn Zalo
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-b border-stone-800 pb-10 md:grid-cols-2">
          <div>
            <div className="text-xl font-extrabold text-white">{brandName}</div>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-stone-400">{tagline}</p>
          </div>
          <div className="space-y-2.5 text-sm md:justify-self-end">
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-rose-400" />
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                {contact.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-rose-400" />
              <a href={`mailto:${contact.email}`} className="hover:text-white">
                {contact.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-rose-400" />
              <span>{contact.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-rose-400" />
              <span>{contact.hours}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} {brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
