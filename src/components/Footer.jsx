import { school as s } from "../data/school"

export function Footer() {
  return (
    <footer className="bg-brand px-4 py-10 text-white sm:px-6 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div>
          <p className="font-display text-lg font-semibold sm:text-xl">{s.name}</p>
          <p className="mt-1 text-sm text-white/65">
            {s.place} · EIIN {s.eiin}
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/75 sm:gap-x-5">
          {s.nav.map((item) => (
            <a key={item.href} href={item.href} className="py-1 hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-white/15 pt-5 text-center text-xs text-white/50 sm:mt-10 sm:pt-6 sm:text-left">
        © {new Date().getFullYear()} {s.name}, {s.place}. All rights reserved.
      </p>
    </footer>
  )
}
