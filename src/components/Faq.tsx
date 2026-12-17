import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { siteConfig } from '../data/content'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-[#FFFBF7] py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">Hỏi đáp</p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Câu hỏi thường gặp
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-base font-semibold text-stone-900 hover:bg-rose-50/40"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-stone-400 transition-transform ${
                      isOpen ? 'rotate-180 text-rose-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-rose-50 px-5 py-4 text-sm leading-relaxed text-stone-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
