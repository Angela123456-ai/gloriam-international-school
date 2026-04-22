import { useState } from 'react'
import { getSiteContent } from '../data/siteContent'
import PageHero from '../components/PageHero'
import { createMessage } from '../utils/api'
import { useI18n } from '../i18n/I18nProvider'

function ContactPage() {
  const { language } = useI18n()
  const siteContent = getSiteContent(language)
  const isFr = language === 'fr'
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (
      !formData.fullName.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus('Please fill in all fields before sending your message.')
      return
    }

    try {
      await createMessage(formData)
      setStatus('Message sent successfully. Admissions team will contact you soon.')
      setFormData({
        fullName: '',
        phoneNumber: '',
        email: '',
        message: '',
      })
    } catch (error) {
      setStatus(error.message || 'Unable to send message right now.')
    }
  }

  return (
    <>
      <PageHero
        title={isFr ? 'Contact' : 'Contact Us'}
        subtitle={
          isFr
            ? "Nous sommes heureux de repondre a vos questions et d'aider a l'inscription."
            : "We're happy to answer questions and help with enrollment."
        }
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-[32px] border border-[#d4af37]/35 bg-white p-7 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4 text-sm">
              <div>
                <div className="font-semibold text-[#0b2a52]">Address</div>
                <div className="mt-1 text-[#0b2a52]/80">{siteContent.location}</div>
              </div>
              <div>
                <div className="font-semibold text-[#0b2a52]">Phone</div>
                <a
                  href={`tel:${siteContent.phone}`}
                  className="mt-1 inline-flex text-[#0b2a52]/80 underline decoration-[#d4af37]/50 underline-offset-4 hover:text-[#0b2a52]"
                >
                  {siteContent.phone}
                </a>
              </div>
              <div>
                <div className="font-semibold text-[#0b2a52]">Email</div>
                <a
                  className="mt-1 inline-flex text-[#0b2a52]/80 underline decoration-[#d4af37]/50 underline-offset-4 hover:text-[#0b2a52]"
                  href={`mailto:${siteContent.email}`}
                >
                  {siteContent.email}
                </a>
              </div>
              <div>
                <div className="font-semibold text-[#0b2a52]">
                  Social Media / WhatsApp
                </div>
                <a
                  href={`https://wa.me/25${siteContent.whatsapp.replace(/\D/g, '')}`}
                  className="mt-1 inline-flex text-[#0b2a52]/80 underline decoration-[#d4af37]/50 underline-offset-4 hover:text-[#0b2a52]"
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteContent.social}
                </a>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={`tel:${siteContent.phone}`}
                  className="rounded-xl bg-[#0b2a52] px-4 py-2 text-xs font-semibold text-white"
                >
                  Call School
                </a>
                <a
                  href={`https://wa.me/25${siteContent.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-[#d4af37]/45 bg-[#fff9ea] px-4 py-2 text-xs font-semibold text-[#0b2a52]"
                >
                  WhatsApp Chat
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/35 bg-[#fff9ea] p-6">
              <div className="text-sm font-semibold text-[#0b2a52]">
                Quick message
              </div>
              <p className="mt-1 text-sm text-[#0b2a52]/80">
                Send us your details and our admissions team will contact you as
                soon as possible.
              </p>

              <form className="mt-5 grid gap-3" onSubmit={handleSubmit}>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                  placeholder="Full name"
                  autoComplete="name"
                />
                <input
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                  placeholder="Phone number"
                  autoComplete="tel"
                />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                  placeholder="Email address"
                  autoComplete="email"
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[120px] w-full resize-none rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                  placeholder="How can we help?"
                />
                {status ? (
                  <div className="rounded-xl border border-[#d4af37]/35 bg-white px-3 py-2 text-xs text-[#0b2a52]">
                    {status}
                  </div>
                ) : null}
                <button
                  className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#0b2a52] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a2242]"
                  type="submit"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
