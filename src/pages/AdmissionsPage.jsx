import { Link } from 'react-router-dom'
import { PrimaryLogo } from '../components/SchoolLogos'
import PageHero from '../components/PageHero'
import { getSiteContent } from '../data/siteContent'
import { useI18n } from '../i18n/I18nProvider'

function AdmissionsPage() {
  const { language } = useI18n()
  const siteContent = getSiteContent(language)
  const isFr = language === 'fr'
  return (
    <>
      <PageHero
        title={isFr ? 'Admissions' : 'Admissions'}
        subtitle={
          isFr
            ? "Des etapes simples pour commencer le parcours de votre enfant a Gloriam."
            : "Simple steps to start your child's journey at Gloriam International School."
        }
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#0b2a52]">
                {isFr ? 'Pourquoi nous choisir' : 'Why Choose Us'}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {siteContent.whyChooseUs.map((reason) => (
                  <li key={reason} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="relative rounded-3xl border border-[#d4af37]/35 bg-gradient-to-br from-[#0b2a52] to-[#10376a] p-6 text-white shadow-sm">
              <Link
                to="/admin"
                className="absolute right-4 top-4 rounded-lg border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-white/20"
              >
                {isFr ? 'Connexion Admin' : 'Admin Login'}
              </Link>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  {isFr ? "Comment s'inscrire" : 'How to Enroll'}
                </h2>
                <PrimaryLogo className="h-10 w-10 rounded-lg border border-white/20 bg-white object-contain p-1" />
              </div>
              
              <ol className="mt-4 space-y-3 text-sm">
                {siteContent.admissionsSteps.map((step, idx) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold ring-1 ring-white/15">
                      {idx + 1}
                    </span>
                    <span className="text-white/90">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="rounded-xl bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#0b2a52] hover:bg-[#e2bf4a]"
                >
                  {isFr ? 'Contacter les admissions' : 'Contact Admissions'}
                </Link>
                <Link
                  to="/contact"
                  className="rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  {isFr ? 'Demander des informations' : 'Request Information'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AdmissionsPage
