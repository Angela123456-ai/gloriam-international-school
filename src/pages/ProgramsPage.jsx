import { Link } from 'react-router-dom'
import { PrimaryLogo, SecondaryLogo } from '../components/SchoolLogos'
import PageHero from '../components/PageHero'
import { getSiteContent } from '../data/siteContent'
import { useI18n } from '../i18n/I18nProvider'

const programStyles = [
  {
    card: 'border-[#d4af37]/40 bg-gradient-to-br from-[#fff3ce] to-[#fffdf5]',
    title: 'text-[#0b2a52]',
    text: 'text-[#0b2a52]/85',
    badge: 'bg-[#0b2a52] text-white',
    bullet: 'bg-[#d4af37]',
    logo: 'secondary',
    cta: 'text-[#0b2a52]',
  },
  {
    card: 'border-[#1f4f88]/35 bg-gradient-to-br from-[#e8f0fe] to-white',
    title: 'text-[#0b2a52]',
    text: 'text-[#0b2a52]/85',
    badge: 'bg-[#d4af37] text-[#0b2a52]',
    bullet: 'bg-[#1f4f88]',
    logo: 'primary',
    cta: 'text-[#0b2a52]',
  },
  {
    card: 'border-[#0b2a52]/25 bg-gradient-to-br from-[#0b2a52] to-[#123d74]',
    title: 'text-white',
    text: 'text-white/85',
    badge: 'bg-white/15 text-white',
    bullet: 'bg-[#d4af37]',
    logo: 'secondary',
    cta: 'text-[#f6d776]',
  },
]

function ProgramsPage() {
  const { language } = useI18n()
  const siteContent = getSiteContent(language)
  const isFr = language === 'fr'
  return (
    <>
      <PageHero
        title={isFr ? 'Programmes / Classes' : 'Programs / Classes'}
        subtitle={
          isFr
            ? 'De lapprentissage precoce a la preparation avancee, nos programmes construisent des bases solides.'
            : 'From early learning to advanced preparation, our programs build strong foundations and future-ready skills.'
        }
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4 text-xs font-medium text-[#0b2a52]/70">
          {isFr
            ? 'Concu avec un systeme de cartes responsive adapte au web et mobile.'
            : 'Built with a responsive card system ready for web and mobile app UI.'}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {siteContent.programs.map((program, index) => (
            // Each program has a distinct visual form for quick recognition.
            <div
              key={program.title}
              className={`relative overflow-hidden rounded-3xl border p-6 shadow-sm ${programStyles[index].card}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${programStyles[index].badge}`}
                  >
                    {program.title}
                  </span>
                </div>
                {programStyles[index].logo === 'primary' ? (
                  <PrimaryLogo className="h-9 w-9 rounded-md border border-[#d4af37]/35 bg-white object-contain p-1 opacity-95" />
                ) : (
                  <SecondaryLogo className="h-9 w-9 rounded-md border border-[#d4af37]/35 bg-white object-cover p-1 opacity-95" />
                )}
              </div>
              <h2 className={`mt-3 text-lg font-bold ${programStyles[index].title}`}>
                {program.title}
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {program.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span
                      className={`mt-2 h-1.5 w-1.5 rounded-full ${programStyles[index].bullet}`}
                    />
                    <span className={programStyles[index].text}>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-6 inline-flex rounded-lg border border-current/20 px-3 py-2 text-sm font-semibold ${programStyles[index].cta}`}
              >
                {isFr ? `Demander ${program.title} →` : `Ask about ${program.title} →`}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default ProgramsPage
