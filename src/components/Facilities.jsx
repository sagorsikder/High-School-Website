import { school as s } from "../data/school"

export function Facilities() {
  return (
    <section className="border-y border-brand/10 bg-brand px-4 py-14 text-white sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
          Campus
        </p>
        <h2 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight sm:text-4xl">
          {s.facilities.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
          {s.facilities.intro}
        </p>
        <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8">
          {s.facilities.items.map((item) => (
            <div key={item.title} className="border-t border-white/20 pt-4 sm:pt-5">
              <h3 className="font-display text-lg font-semibold text-accent sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/75 sm:text-base">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
