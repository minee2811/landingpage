import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react'
import { siteConfig } from '../data/content'

export function Hero() {
  const { hero, ctaPrimary, ctaSecondary } = siteConfig

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-rose-50/70 via-[#FFFBF7] to-[#FFFBF7] pt-12 pb-20 sm:pt-20 sm:pb-28">
      {/* Soft ambient blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-rose-200/35 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-rose-500" />
            {hero.badge}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
            {hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href={ctaPrimary.href}
              className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition hover:-translate-y-0.5 hover:bg-rose-700"
            >
              {ctaPrimary.label}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={ctaSecondary.href}
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-7 py-3.5 text-sm font-semibold text-stone-700 transition hover:border-rose-300 hover:bg-rose-50/50"
            >
              {ctaSecondary.label}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-rose-200/70 pt-8">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-extrabold text-stone-900 sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs font-medium text-stone-500 sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-rose-950/12">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 left-4 right-4 flex items-center gap-3 rounded-2xl border border-rose-100 bg-white/95 p-4 shadow-xl shadow-stone-900/10 backdrop-blur sm:left-6 sm:right-auto">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-stone-900">{hero.floatingCard.title}</div>
              <div className="text-xs text-stone-500">{hero.floatingCard.subtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
