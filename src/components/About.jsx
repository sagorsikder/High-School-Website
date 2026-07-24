import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <SectionHeading title={s.about.title} intro={s.about.body} />
      <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-brand/10 pt-8 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-10">
        <div className="border-b border-brand/10 pb-5 sm:border-b-0 sm:pb-0">
          <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-muted sm:text-xs sm:tracking-[0.18em]">
            EIIN
          </dt>
          <dd className="mt-1.5 font-display text-xl font-semibold text-brand sm:mt-2 sm:text-2xl">
            {s.eiin}
          </dd>
        </div>
        <div className="border-b border-brand/10 pb-5 sm:border-b-0 sm:pb-0">
          <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-muted sm:text-xs sm:tracking-[0.18em]">
            Established
          </dt>
          <dd className="mt-1.5 font-display text-xl font-semibold text-brand sm:mt-2 sm:text-2xl">
            {s.established}
          </dd>
        </div>
        <div>
          <dt className="text-[0.65rem] uppercase tracking-[0.16em] text-ink-muted sm:text-xs sm:tracking-[0.18em]">
            Location
          </dt>
          <dd className="mt-1.5 font-display text-xl font-semibold text-brand sm:mt-2 sm:text-2xl">
            Basail, {s.place}
          </dd>
        </div>
      </dl>
    </section>
  )
}
