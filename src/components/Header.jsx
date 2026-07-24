import { useEffect, useState } from "react"
import { school as s } from "../data/school"

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid
          ? "border-b border-brand/10 bg-white/95 text-brand shadow-sm backdrop-blur"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <a href="#top" className="min-w-0 flex-1 pr-2" onClick={() => setOpen(false)}>
          <span className="block truncate font-display text-base font-semibold tracking-tight sm:hidden">
            {s.shortName}
          </span>
          <span className="hidden truncate font-display text-lg font-semibold tracking-tight sm:block sm:text-xl">
            {s.name}
          </span>
          <span
            className={`mt-0.5 block truncate text-[0.7rem] sm:text-xs ${
              solid ? "text-ink-muted" : "text-white/70"
            }`}
          >
            {s.place} · EIIN {s.eiin}
          </span>
        </a>

        <nav className="hidden items-center gap-5 text-sm font-medium xl:gap-6 lg:flex">
          {s.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap transition-colors ${
                solid ? "hover:text-accent" : "text-white/90 hover:text-accent"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="relative flex h-4 w-5 flex-col justify-between">
            <span
              className={`h-0.5 w-full origin-center transition-transform ${
                solid ? "bg-brand" : "bg-white"
              } ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-full transition-opacity ${
                solid ? "bg-brand" : "bg-white"
              } ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full origin-center transition-transform ${
                solid ? "bg-brand" : "bg-white"
              } ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <div className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-brand/10 bg-white px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 lg:hidden">
          <nav className="flex flex-col">
            {s.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-brand/8 py-3.5 text-base font-medium text-brand active:bg-surface"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#admission"
              onClick={() => setOpen(false)}
              className="mt-4 mb-2 inline-flex items-center justify-center bg-accent px-4 py-3 text-sm font-semibold text-brand"
            >
              {s.hero.ctaLabel}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
