import { getSiteContent } from '../data/siteContent'
import { PrimaryLogo, SecondaryLogo } from './SchoolLogos'
import { useI18n } from '../i18n/I18nProvider'

function Footer() {
  const { language } = useI18n()
  const siteContent = getSiteContent(language)
  const countryLine =
    language === 'fr'
      ? 'Gloriam.rw - Ecole Internationale au Rwanda'
      : 'Gloriam.rw - International School in Rwanda'
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteContent.location,
  )}`

  return (
    <footer className="border-t border-[#d4af37]/25 bg-gradient-to-b from-white to-[#fffdf7]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <PrimaryLogo className="h-16 w-16 rounded-xl border border-[#d4af37]/45 bg-white object-contain p-1 shadow-sm sm:h-20 sm:w-20" />
            <SecondaryLogo className="h-16 w-12 rounded-xl border border-[#d4af37]/45 bg-white object-cover p-1 shadow-sm sm:h-20 sm:w-14" />
          </div>
          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-1 py-0.5 transition hover:bg-[#fff3ce]"
            title={siteContent.location}
          >
            <div className="text-base font-semibold text-[#0b2a52] sm:text-lg">
              {siteContent.schoolName}
            </div>
            <div className="text-xs font-medium text-[#0b2a52]/70 sm:text-sm">
              {countryLine}
            </div>
          </a>
        </div>
        <a
          href={mapsLink}
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#0b2a52]/75 underline decoration-[#d4af37]/50 underline-offset-4 hover:text-[#0b2a52] sm:text-sm"
          title={siteContent.location}
        >
          Copyright {new Date().getFullYear()} {siteContent.schoolName}. All rights
          reserved.
        </a>
      </div>
    </footer>
  )
}

export default Footer
