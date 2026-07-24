import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Events() {
  return (
    <section className="border-y border-brand/10 bg-surface px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={s.events.title} intro={s.events.intro} />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {s.events.items.map((e) => (
            <li key={e.title} className="border-t-2 border-brand pt-3 sm:pt-4">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-accent sm:text-xs sm:tracking-[0.18em]">
                {e.month}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-brand sm:text-xl">
                {e.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{e.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
