export function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs sm:tracking-[0.2em]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 font-display text-[1.75rem] font-semibold leading-tight text-brand sm:text-4xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-muted sm:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  )
}
