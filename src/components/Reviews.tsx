import { Star } from 'lucide-react'
import { siteConfig } from '../data/content'

export function Reviews() {
  return (
    <section id="reviews" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Khách hàng nói gì?
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Hơn 12.000 khách hàng tin chọn mỗi ngày
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between rounded-3xl border border-rose-100 bg-[#FFFBF7] p-6"
            >
              <div>
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone-700">“{review.quote}”</p>
              </div>
              <div className="mt-6 border-t border-rose-100 pt-4">
                <div className="text-sm font-bold text-stone-900">{review.name}</div>
                <div className="text-xs text-stone-500">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
