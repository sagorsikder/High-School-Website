import { school as s } from "../data/school"

export function MissionVision() {
  return (
    <section className="border-y border-brand/10 bg-white px-4 py-14 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
            Mission
          </p>
          <p className="mt-3 font-display text-xl leading-snug text-brand sm:mt-4 sm:text-3xl">
            {s.missionVision.mission}
          </p>
        </div>
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
            Vision
          </p>
          <p className="mt-3 font-display text-xl leading-snug text-brand sm:mt-4 sm:text-3xl">
            {s.missionVision.vision}
          </p>
        </div>
      </div>
    </section>
  )
}
