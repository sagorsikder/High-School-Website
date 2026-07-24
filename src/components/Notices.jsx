import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Notices() {
  return (
    <section
      id="notices"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <SectionHeading title={s.notices.title} intro={s.notices.intro} />
      <ul className="mt-10 space-y-6 sm:mt-12 sm:space-y-8">
        {s.notices.items.map((n) => (
          <li
            key={n.title}
            className="grid gap-1.5 border-t border-brand/10 pt-5 sm:grid-cols-[8rem_1fr] sm:gap-2 sm:pt-6"
          >
            <time className="text-xs font-medium text-accent sm:text-sm">{n.date}</time>
            <div>
              <h3 className="font-display text-lg font-semibold text-brand sm:text-xl">
                {n.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted sm:text-base">{n.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
