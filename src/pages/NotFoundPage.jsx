import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'

function NotFoundPage() {
  const { language } = useI18n()
  const title = language === 'fr' ? 'Page introuvable' : 'Page Not Found'
  const subtitle =
    language === 'fr'
      ? "La page que vous recherchez n'existe pas."
      : 'The page you are looking for does not exist.'
  const cta = language === 'fr' ? "Retour a l'accueil" : 'Go Back Home'
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#d4af37]/35 bg-white/95 p-8 text-center shadow-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#fff3ce] text-xl font-bold text-[#0b2a52]">
          404
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900">{title}</h1>
        <p className="mt-3 text-slate-600">{subtitle}</p>
        <p className="mt-2 text-sm text-[#0b2a52]/70">
          {language === 'fr'
            ? 'Verifiez le lien ou retournez a la page principale.'
            : 'Please check the link or return to the home page.'}
        </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-xl bg-[#0b2a52] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a2242]"
      >
        {cta}
      </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
