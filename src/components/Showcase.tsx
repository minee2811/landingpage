import { siteConfig } from '../data/content'

export function Showcase() {
  return (
    <section id="flavors" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Bộ sưu tập hương vị
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Hương vị tươi mới, mê ngay từ muỗng đầu tiên
          </h2>
          <p className="mt-3 text-sm text-stone-600 sm:text-base">
            Mỗi hũ sữa chua được ủ mới mỗi ngày từ sữa tươi thanh trùng và trái cây chín tự nhiên.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {siteConfig.flavors.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-rose-100 bg-[#FFFBF7] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-950/8"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-rose-50">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-rose-600 shadow-xs backdrop-blur">
                  {item.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-stone-900">{item.name}</h3>
                  <span className="shrink-0 text-base font-extrabold text-rose-600">{item.price}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-xs font-medium text-stone-500">
                  <span>{item.unit}</span>
                  <span>•</span>
                  <span className="text-emerald-700">{item.calories}</span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center justify-center rounded-full border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white"
                >
                  Đặt vị này
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
