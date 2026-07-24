import { school as s } from "../data/school"
import { SectionHeading } from "./SectionHeading"

export function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-20 mx-auto max-w-6xl px-4 py-14 sm:scroll-mt-24 sm:px-6 sm:py-24"
    >
      <SectionHeading title={s.gallery.title} intro={s.gallery.intro} />
      <div className="mt-10 grid grid-cols-1 gap-3 xs:grid-cols-2 sm:mt-12 sm:grid-cols-3 sm:gap-4">
        {s.gallery.images.map((img) => (
          <div
            key={img.label}
            className="relative aspect-[16/10] overflow-hidden xs:aspect-[4/3]"
            style={{ backgroundColor: img.color }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.45),transparent_55%)]" />
            <p className="absolute bottom-3 left-3 text-sm font-medium text-white">
              {img.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
