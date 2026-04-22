import { Link } from 'react-router-dom'
import { PrimaryLogo, SecondaryLogo } from '../components/SchoolLogos'
import { getSiteContent } from '../data/siteContent'
import { useI18n } from '../i18n/I18nProvider'

function HomePage() {
  const { t, language } = useI18n()
  const siteContent = getSiteContent(language)
  const isFr = language === 'fr'

  return (
    <section className="px-4 pb-12 pt-6 md:px-8 md:pb-16 md:pt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1.08fr)_30rem]">
          <div className="pt-2 md:pt-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8e2f1] bg-white px-4 py-1.5 text-xs font-semibold text-[#365073] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t('common.location')}
            </div>
            <div className="mt-3 text-sm font-medium text-[#1f4f88]">
              {isFr
                ? 'Gloriam.rw - Ecole Internationale au Rwanda'
                : 'Gloriam.rw - International School in Rwanda'}
            </div>
            <h1 className="mt-6 max-w-3xl text-balance text-5xl font-black leading-[0.95] tracking-[-0.05em] text-[#091f46] md:text-6xl xl:text-[4.25rem]">
              {siteContent.headline}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-[#38506e]">
              {siteContent.subheadline}
            </p>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-[#334155]">
              {siteContent.welcomeText}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/admissions"
                className="rounded-2xl bg-[#e0b72d] px-7 py-4 text-base font-semibold text-[#0b2a52] shadow-[0_10px_24px_rgba(224,183,45,0.24)] transition hover:bg-[#edc33a]"
              >
                {t('nav.enroll')}
              </Link>
              <Link
                to="/contact"
                className="rounded-2xl border border-[#d8b860] bg-white px-7 py-4 text-base font-semibold text-[#0b2a52] transition hover:bg-[#fff9ea]"
              >
                {t('nav.contactUs')}
              </Link>
            </div>
          </div>

          <div className="relative xl:pt-6">
            <div className="absolute inset-4 -z-10 rounded-[36px] bg-gradient-to-br from-[#d4af37]/18 via-white to-[#0b2a52]/10 blur-2xl" />
            <div className="rounded-[32px] border border-[#e5c876] bg-white/92 p-6 shadow-[0_24px_70px_rgba(11,42,82,0.08)] backdrop-blur">
              <div className="flex items-start gap-3">
                <div className="flex items-center gap-2.5">
                  <PrimaryLogo className="h-16 w-16 rounded-2xl border border-[#e5c876] bg-white object-contain p-1 shadow-sm" />
                  <SecondaryLogo className="h-16 w-14 rounded-2xl border border-[#e5c876] bg-white object-cover p-1 shadow-sm" />
                </div>
                <div className="pt-1">
                  <div className="text-[1.75rem] font-semibold leading-tight text-[#0b2a52]">
                    {siteContent.schoolName}
                  </div>
                  <div className="mt-1 text-base leading-7 text-[#5f6f84]">
                    {isFr
                      ? 'Bukinanyana Cell • Secteur Cyuve • Musanze • Rwanda'
                      : 'Bukinanyana Cell • Cyuve Sector • Musanze • Rwanda'}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[24px] bg-[#12315f] px-6 py-5 text-white">
                <div className="text-xl font-semibold">
                  A Bright Beginning to a World of Learning
                </div>
                <div className="mt-3 text-base leading-7 text-white/82">
                  Join a community that nurtures responsible, innovative, and
                  globally competitive learners.
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {siteContent.programs.map((program) => (
                  <div
                    key={program.title}
                    className="rounded-[24px] border border-[#edd79a] bg-[#fffdfa] p-5"
                  >
                    <div className="text-2xl font-semibold text-[#0b2a52]">
                      {program.title}
                    </div>
                    <div className="mt-3 text-base leading-7 text-[#5d6f85]">
                      {program.points[0]}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[24px] border border-[#edd79a] bg-[#fff9ea] p-5">
                <div className="text-xl font-semibold text-[#0b2a52]">
                  Official School Identity
                </div>
                <div className="mt-2 text-sm leading-6 text-[#5a6a80]">
                  We present both official logos across the website to reinforce
                  a trusted and consistent school brand.
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <PrimaryLogo className="h-16 w-16 rounded-2xl border border-[#e5c876] bg-white object-contain p-1 shadow-sm" />
                  <SecondaryLogo className="h-16 w-14 rounded-2xl border border-[#e5c876] bg-white object-cover p-1 shadow-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomePage
