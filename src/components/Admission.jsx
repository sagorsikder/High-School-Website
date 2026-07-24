import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Admission() {
  return (
    <section
      id="admission"
      className="scroll-mt-20 border-y border-brand/10 bg-white px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading title={s.admission.title} intro={s.admission.intro} />
        <ol className="mt-10 max-w-2xl space-y-4 sm:mt-12 sm:space-y-5">
          {s.admission.steps.map((step, i) => (
            <li key={step} className="flex gap-3 sm:gap-4">
              <span className="shrink-0 font-display text-xl font-semibold text-accent sm:text-2xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pt-0.5 text-base leading-relaxed text-ink sm:pt-1 sm:text-lg">
                {step}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-sm text-ink-muted sm:mt-10">
          {s.admission.note}
        </p>
      </div>
    </section>
  )
}
