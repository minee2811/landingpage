import {
  Milk,
  Clock,
  Sparkles,
  Leaf,
  ShieldCheck,
  Snowflake,
} from 'lucide-react'
import { siteConfig } from '../data/content'

const iconMap = {
  Milk,
  Clock,
  Sparkles,
  Leaf,
  ShieldCheck,
  Snowflake,
}

export function Features() {
  return (
    <section id="features" className="bg-[#FFFBF7] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Tại sao chọn Láng - Tiệm sữa chua?
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Tỉ mỉ trong từng công đoạn, trọn vẹn vị ngon tự nhiên
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.features.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-rose-100/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-stone-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
