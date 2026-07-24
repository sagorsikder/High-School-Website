import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <SectionHeading title={s.contact.title} intro={s.contact.intro} />
      <div className="mt-10 grid gap-8 sm:mt-12 sm:gap-10 md:grid-cols-2">
        <address className="not-italic">
          <p className="font-display text-xl font-semibold text-brand sm:text-2xl">
            {s.name}
          </p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
            {s.address}
          </p>
          <dl className="mt-6 space-y-4 text-sm sm:mt-8">
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted sm:tracking-[0.16em]">
                Phone
              </dt>
              <dd className="mt-1 text-base text-brand">
                <a
                  href={`tel:${s.phone.replace(/\s/g, "")}`}
                  className="inline-block py-0.5 hover:text-accent"
                >
                  {s.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted sm:tracking-[0.16em]">
                Email
              </dt>
              <dd className="mt-1 break-all text-base text-brand">
                <a href={`mailto:${s.email}`} className="hover:text-accent">
                  {s.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted sm:tracking-[0.16em]">
                Office hours
              </dt>
              <dd className="mt-1 text-base text-brand">{s.contact.officeHours}</dd>
            </div>
            <div>
              <dt className="text-[0.65rem] uppercase tracking-[0.14em] text-ink-muted sm:tracking-[0.16em]">
                EIIN
              </dt>
              <dd className="mt-1 text-base font-semibold text-brand">{s.eiin}</dd>
            </div>
          </dl>
        </address>

        <div className="flex min-h-52 items-end bg-brand p-5 text-white sm:min-h-80 sm:p-8">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.16em] text-accent sm:text-xs sm:tracking-[0.18em]">
              Visit
            </p>
            <p className="mt-3 font-display text-xl font-semibold leading-snug sm:text-3xl">
              You are welcome at our campus in Dumnibari, Basail.
            </p>
            <p className="mt-3 text-xs text-white/70 sm:text-sm">
              Add a Google Maps embed URL in{" "}
              <code className="text-accent">src/data/school.js</code> when ready.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
