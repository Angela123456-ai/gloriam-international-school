import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { getSiteContent } from '../data/siteContent'
import { PrimaryLogo } from './SchoolLogos'
import { useI18n } from '../i18n/I18nProvider'

function NavIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  )
}

function linkClassName({ isActive }) {
  return isActive
    ? 'flex items-center gap-3 rounded-2xl bg-[#f1f3f5] px-4 py-3 text-sm font-semibold text-[#0b2a52] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.75)]'
    : 'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-[#f8fafc] hover:text-[#0b2a52]'
}

function mobileLinkClassName({ isActive }) {
  return isActive
    ? 'flex items-center gap-4 rounded-r-full bg-[#dbeafe] px-5 py-3 text-base font-semibold text-[#0b2a52]'
    : 'flex items-center gap-4 rounded-r-full px-5 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-[#eef4ff] hover:text-[#0b2a52]'
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { t, language, changeLanguage } = useI18n()
  const siteContent = getSiteContent(language)
  const countryTagline =
    language === 'fr'
      ? 'Gloriam.rw - Ecole basee au Rwanda'
      : 'Gloriam.rw - School based in Rwanda'
  const navItems = [
    { to: '/', label: t('nav.home'), icon: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z' },
    { to: '/about', label: t('nav.about'), icon: 'M12 21a9 9 0 1 0 0-18a9 9 0 0 0 0 18Zm0-12.5a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5ZM12 17v-5' },
    { to: '/programs', label: t('nav.programs'), icon: 'M4 6.5A2.5 2.5 0 0 1 6.5 4H20v14H6.5A2.5 2.5 0 0 0 4 20.5v-14ZM4 6.5v14M8 8h8M8 12h8' },
    { to: '/admissions', label: t('nav.admissions'), icon: 'M12 3l7 4v5c0 4.2-2.6 7.4-7 9c-4.4-1.6-7-4.8-7-9V7l7-4Zm-3 9 2 2 4-4' },
    { to: '/contact', label: t('nav.contact'), icon: 'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1 8 6 8-6' },
    { to: '/portal', label: t('nav.portal'), icon: 'M12 3a4 4 0 0 1 4 4v1h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1V7a4 4 0 0 1 4-4Zm-2 5h4V7a2 2 0 1 0-4 0v1Z' },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#d4af37]/20 bg-white/90 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/35 bg-[#fffdf7] text-[#0b2a52] shadow-sm hover:bg-[#f8f5eb] md:hidden"
              aria-label="Open navigation menu"
              onClick={() => setIsMenuOpen(true)}
            >
              <MenuIcon />
            </button>

            <NavLink to="/" className="flex items-center gap-2">
              <PrimaryLogo className="h-12 w-12 rounded-lg border border-[#e5c876] bg-white object-contain p-1 shadow-sm sm:h-14 sm:w-14" />
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide text-[#0b2a52] sm:text-base">
                  GLORIAM
                </div>
                <div className="text-xs text-[#0b2a52]/80">{t('common.schoolName')}</div>
              </div>
            </NavLink>
          </div>
        </div>
      </header>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-[#e2e8f0] bg-[#fcfcfb]/95 px-5 py-6 backdrop-blur md:flex md:flex-col">
        <NavLink to="/" className="flex items-center gap-3">
          <PrimaryLogo className="h-14 w-14 rounded-2xl border border-[#e5c876] bg-white object-contain p-1 shadow-sm" />
          <div>
            <div className="text-lg font-semibold tracking-wide text-[#0b2a52]">GLORIAM</div>
            <div className="text-xs text-[#0b2a52]/80">{t('common.schoolName')}</div>
            <div className="mt-1 text-[11px] text-[#0b2a52]/65">{countryTagline}</div>
          </div>
        </NavLink>

        <nav className="mt-8 flex flex-1 flex-col gap-2">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClassName}>
              <NavIcon path={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="space-y-4 border-t border-slate-200 pt-5">
          <div className="rounded-[28px] bg-[#f8fafc] px-4 py-4 shadow-sm">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              {t('common.switchLang')}
            </label>
            <select
              value={language}
              onChange={(event) => changeLanguage(event.target.value)}
              className="w-full rounded-2xl border border-[#d4af37]/45 bg-white px-3 py-2 text-sm font-semibold text-[#0b2a52]"
            >
              <option value="en">{t('common.english')}</option>
              <option value="fr">{t('common.french')}</option>
            </select>
          </div>

          <NavLink
            to="/admissions"
            className="block rounded-2xl bg-[#12315f] px-4 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#0a2242]"
          >
            {t('nav.enroll')}
          </NavLink>

          <a
            href={`mailto:${siteContent.email}`}
            className="block rounded-2xl border border-[#d4af37]/45 bg-white px-4 py-3 text-center text-sm font-semibold text-[#0b2a52] shadow-sm hover:bg-[#fff9ea]"
          >
            {t('nav.contactUs')}
          </a>
        </div>
      </aside>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex bg-slate-900/20 md:hidden">
          <button
            type="button"
            className="absolute inset-0 h-full w-full bg-transparent"
            aria-label={t('nav.closeMenu')}
            onClick={() => setIsMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-[19rem] overflow-y-auto rounded-r-[2rem] bg-[#f8fafc] pt-4 shadow-2xl">
            <div className="flex items-center gap-3 px-4 pb-5">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#0b2a52] transition-colors hover:bg-white"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <CloseIcon />
              </button>
              <NavLink to="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
                <PrimaryLogo className="h-11 w-11 rounded-lg border border-[#d4af37]/40 bg-white p-1 shadow-sm" />
                <div>
                  <div className="text-base font-semibold text-[#0b2a52]">GLORIAM</div>
                  <div className="text-[11px] text-[#0b2a52]/75">{countryTagline}</div>
                </div>
              </NavLink>
            </div>
            <nav className="space-y-1 pr-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={mobileLinkClassName}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <NavIcon path={item.icon} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
            <div className="mt-8 space-y-4 px-5">
              <div className="rounded-3xl bg-white px-4 py-4 shadow-sm">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('common.switchLang')}
                </label>
                <select
                  value={language}
                  onChange={(event) => changeLanguage(event.target.value)}
                  className="w-full rounded-2xl border border-[#d4af37]/45 bg-[#fffdf7] px-3 py-2 text-sm font-semibold text-[#0b2a52]"
                >
                  <option value="en">{t('common.english')}</option>
                  <option value="fr">{t('common.french')}</option>
                </select>
              </div>
              <NavLink
                to="/admissions"
                className="block rounded-2xl bg-[#0b2a52] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0a2242]"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.enroll')}
              </NavLink>
              <a
                href={`mailto:${siteContent.email}`}
                className="block rounded-2xl border border-[#d4af37]/45 bg-white px-4 py-3 text-sm font-semibold text-[#0b2a52] shadow-sm hover:bg-[#fff9ea]"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('nav.contactUs')}
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}

export default Navbar
