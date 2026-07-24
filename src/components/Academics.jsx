import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Academics() {
  return (
    <section
      id="academics"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <SectionHeading title={s.academics.title} intro={s.academics.intro} />
      <div className="mt-10 grid gap-8 sm:mt-12 sm:gap-10 md:grid-cols-3">
        {s.academics.levels.map((level) => (
          <div key={level.name} className="border-t-2 border-accent pt-4 sm:pt-5">
            <h3 className="font-display text-xl font-semibold text-brand sm:text-2xl">
              {level.name}
            </h3>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">{level.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 sm:mt-14">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink-muted sm:text-sm sm:tracking-[0.16em]">
          Core subjects
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-brand sm:mt-4 sm:gap-x-6">
          {s.academics.subjects.map((subject) => (
            <li key={subject} className="text-sm sm:text-lg">
              {subject}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
