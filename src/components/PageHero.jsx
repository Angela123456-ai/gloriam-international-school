function PageHero({ title, subtitle }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12">
      <div className="relative overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-white/95 p-7 shadow-md backdrop-blur sm:p-10">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#d4af37]/10 via-white to-[#1f4f88]/10" />
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0b2a52] sm:text-4xl md:text-[2.5rem]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#0b2a52]/80 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  )
}

export default PageHero
