import PageHero from '../components/PageHero'
import { getSiteContent } from '../data/siteContent'
import { useI18n } from '../i18n/I18nProvider'

function AboutPage() {
  const { language } = useI18n()
  const siteContent = getSiteContent(language)
  const isFr = language === 'fr'
  return (
    <>
      <PageHero
        title={isFr ? 'A Propos' : 'About Us'}
        subtitle={
          isFr
            ? 'Former des apprenants responsables, innovants et competitifs.'
            : 'Building responsible, innovative, and globally competitive learners.'
        }
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-[#d4af37]/35 bg-gradient-to-br from-white to-[#fffdf7] p-6 shadow-sm">
            <div className="text-sm font-semibold text-[#0b2a52]">
              {isFr ? 'Notre Vision' : 'Our Vision'}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#0b2a52]/80">
              {siteContent.vision}
            </p>
          </div>
          <div className="rounded-3xl border border-[#d4af37]/35 bg-gradient-to-br from-white to-[#fffdf7] p-6 shadow-sm">
            <div className="text-sm font-semibold text-[#0b2a52]">
              {isFr ? 'Notre Mission' : 'Our Mission'}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#0b2a52]/80">
              {siteContent.mission}
            </p>
          </div>
          <div className="rounded-3xl border border-[#d4af37]/35 bg-gradient-to-br from-white to-[#fffdf7] p-6 shadow-sm sm:col-span-2">
            <div className="text-sm font-semibold text-[#0b2a52]">
              {isFr ? 'Valeurs fondamentales' : 'Core Values'}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {siteContent.values.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-[#d4af37]/40 bg-[#fff9ea] px-3 py-1 text-xs font-semibold text-[#0b2a52]"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutPage
