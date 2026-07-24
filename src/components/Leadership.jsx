import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Leadership() {
  const hm = s.leadership.headmaster
  return (
    <section
      id="leadership"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <SectionHeading title={s.leadership.title} />
      <div className="mt-10 max-w-3xl sm:mt-12">
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-accent sm:text-xs sm:tracking-[0.18em]">
          {hm.role}
        </p>
        <p className="mt-2 font-display text-2xl font-semibold text-brand sm:text-4xl">
          {hm.name}
        </p>
        <blockquote className="mt-5 border-l-2 border-accent pl-4 text-base leading-relaxed text-ink-muted sm:mt-6 sm:pl-5 sm:text-lg">
          {hm.message}
        </blockquote>
      </div>
    </section>
  )
}
