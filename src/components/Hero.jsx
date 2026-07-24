import { school as s } from "../data/school"

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] min-h-[100dvh] items-end overflow-hidden bg-brand"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_10%,rgba(212,160,23,0.25),transparent_45%),linear-gradient(155deg,#0d3b2e_0%,#1a5c45_42%,#082820_100%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-28 sm:px-6 sm:pb-24 sm:pt-32">
        <p className="animate-fade-up font-display text-[2rem] font-semibold leading-[1.12] text-white xs:text-4xl sm:text-6xl md:text-7xl">
          {s.name}
          <span className="mt-2 block text-xl font-medium text-accent sm:mt-3 sm:text-3xl md:text-4xl">
            {s.place}
          </span>
        </p>
        <p className="animate-fade-up-delay mt-4 max-w-lg text-[0.95rem] leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
          {s.hero.tagline}
        </p>
        <div className="animate-fade-up-delay mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href={s.hero.ctaHref}
            className="inline-flex w-full items-center justify-center bg-accent px-5 py-3 text-sm font-semibold text-brand transition-transform active:scale-[0.98] sm:w-auto sm:py-2.5 sm:hover:scale-[1.02]"
          >
            {s.hero.ctaLabel}
          </a>
          <p className="text-center text-sm text-white/70 sm:text-left">
            EIIN <span className="font-semibold text-white">{s.eiin}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
