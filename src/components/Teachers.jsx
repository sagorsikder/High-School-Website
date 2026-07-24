import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Teachers() {
  return (
    <section className="border-y border-brand/10 bg-white px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={s.teachers.title} intro={s.teachers.intro} />
        <ul className="mt-10 divide-y divide-brand/10 border-y border-brand/10 sm:mt-12">
          {s.teachers.list.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-5"
            >
              <span className="font-display text-lg font-semibold text-brand sm:text-xl">
                {t.name}
              </span>
              <span className="text-sm text-ink-muted sm:text-right">
                {t.subject}
                {t.note ? ` · ${t.note}` : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
