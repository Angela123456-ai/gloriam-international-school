import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useI18n } from '../i18n/I18nProvider'
import {
  clearUserToken,
  createSchoolRegistration,
  fetchMyRegistrations,
  forgotUserPassword,
  getUserToken,
  loginUser,
  registerUser,
  resetUserPassword,
  setUserToken,
} from '../utils/api'

function UserPortalPage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [authForm, setAuthForm] = useState({ fullName: '', email: '', password: '' })
  const [forgotForm, setForgotForm] = useState({ email: '', token: '', newPassword: '' })
  const [regForm, setRegForm] = useState({
    studentName: '',
    level: 'Nursery',
    parentPhone: '',
    message: '',
  })
  const [loggedIn, setLoggedIn] = useState(false)
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('')

  async function loadMyItems() {
    const token = getUserToken()
    if (!token) return
    const data = await fetchMyRegistrations(token)
    setItems(data.items || [])
  }

  useEffect(() => {
    const token = getUserToken()
    if (!token) return
    setLoggedIn(true)
    loadMyItems().catch(() => {
      clearUserToken()
      setLoggedIn(false)
    })
  }, [])

  function onAuthChange(event) {
    const { name, value } = event.target
    setAuthForm((prev) => ({ ...prev, [name]: value }))
  }

  function onRegChange(event) {
    const { name, value } = event.target
    setRegForm((prev) => ({ ...prev, [name]: value }))
  }

  function onForgotChange(event) {
    const { name, value } = event.target
    setForgotForm((prev) => ({ ...prev, [name]: value }))
  }

  async function onAuthSubmit(event) {
    event.preventDefault()
    setStatus('')
    try {
      const payload =
        mode === 'register'
          ? await registerUser(authForm)
          : await loginUser({ email: authForm.email, password: authForm.password })
      setUserToken(payload.token)
      setLoggedIn(true)
      setAuthForm({ fullName: '', email: '', password: '' })
      await loadMyItems()
    } catch (error) {
      setStatus(error.message || 'Request failed.')
    }
  }

  async function onRegSubmit(event) {
    event.preventDefault()
    setStatus('')
    try {
      await createSchoolRegistration(regForm, getUserToken())
      setRegForm({ studentName: '', level: 'Nursery', parentPhone: '', message: '' })
      setStatus('Registration request submitted successfully.')
      await loadMyItems()
    } catch (error) {
      setStatus(error.message || 'Request failed.')
    }
  }

  async function onForgotSubmit(event) {
    event.preventDefault()
    setStatus('')
    try {
      await forgotUserPassword({ email: forgotForm.email })
      setStatus('If your email exists, a reset token/link has been sent.')
    } catch (error) {
      setStatus(error.message || 'Request failed.')
    }
  }

  async function onResetSubmit(event) {
    event.preventDefault()
    setStatus('')
    try {
      await resetUserPassword({
        token: forgotForm.token,
        newPassword: forgotForm.newPassword,
      })
      setForgotForm({ email: '', token: '', newPassword: '' })
      setMode('login')
      setStatus('Password changed successfully. You can now login.')
    } catch (error) {
      setStatus(error.message || 'Request failed.')
    }
  }

  return (
    <>
      <PageHero title={t('portal.title')} subtitle={t('portal.subtitle')} />
      <section className="mx-auto max-w-6xl px-4 py-10">
        {!loggedIn ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-[#d4af37]/35 bg-white p-6 shadow-sm">
            <div className="mb-4 flex gap-2">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="rounded-lg border border-[#d4af37]/35 px-3 py-2 text-sm font-semibold text-[#0b2a52]"
              >
                {t('auth.login')}
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className="rounded-lg border border-[#d4af37]/35 px-3 py-2 text-sm font-semibold text-[#0b2a52]"
              >
                {t('auth.register')}
              </button>
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="rounded-lg border border-[#d4af37]/35 px-3 py-2 text-sm font-semibold text-[#0b2a52]"
              >
                Forgot password
              </button>
            </div>
            {mode === 'forgot' ? (
              <div className="grid gap-4">
                <form className="grid gap-3" onSubmit={onForgotSubmit}>
                  <input
                    name="email"
                    value={forgotForm.email}
                    onChange={onForgotChange}
                    placeholder="Your account email"
                    className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                  />
                  <button className="rounded-xl bg-[#0b2a52] px-4 py-3 text-white">
                    Send reset email
                  </button>
                </form>
                <form className="grid gap-3" onSubmit={onResetSubmit}>
                  <input
                    name="token"
                    value={forgotForm.token}
                    onChange={onForgotChange}
                    placeholder="Reset token from email"
                    className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                  />
                  <input
                    name="newPassword"
                    value={forgotForm.newPassword}
                    onChange={onForgotChange}
                    placeholder="New password"
                    type="password"
                    className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                  />
                  <button className="rounded-xl bg-[#0b2a52] px-4 py-3 text-white">
                    Reset password
                  </button>
                </form>
              </div>
            ) : (
              <form className="grid gap-3" onSubmit={onAuthSubmit}>
                {mode === 'register' ? (
                  <input
                    name="fullName"
                    value={authForm.fullName}
                    onChange={onAuthChange}
                    placeholder="Full name"
                    className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                  />
                ) : null}
                <input
                  name="email"
                  value={authForm.email}
                  onChange={onAuthChange}
                  placeholder="Email"
                  className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                />
                <input
                  name="password"
                  value={authForm.password}
                  onChange={onAuthChange}
                  placeholder="Password"
                  type="password"
                  className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                />
                <button className="rounded-xl bg-[#0b2a52] px-4 py-3 text-white">
                  {mode === 'register' ? t('auth.register') : t('auth.login')}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#0b2a52]">{t('portal.submit')}</h2>
              <form className="mt-4 grid gap-3" onSubmit={onRegSubmit}>
                <input
                  name="studentName"
                  value={regForm.studentName}
                  onChange={onRegChange}
                  placeholder={t('portal.studentName')}
                  className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                />
                <select
                  name="level"
                  value={regForm.level}
                  onChange={onRegChange}
                  className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                >
                  <option>Nursery</option>
                  <option>Primary</option>
                  <option>Secondary</option>
                </select>
                <input
                  name="parentPhone"
                  value={regForm.parentPhone}
                  onChange={onRegChange}
                  placeholder={t('portal.parentPhone')}
                  className="rounded-xl border border-[#d4af37]/30 px-4 py-3"
                />
                <textarea
                  name="message"
                  value={regForm.message}
                  onChange={onRegChange}
                  placeholder={t('portal.message')}
                  className="min-h-[120px] rounded-xl border border-[#d4af37]/30 px-4 py-3"
                />
                <button className="rounded-xl bg-[#0b2a52] px-4 py-3 text-white">
                  {t('portal.submit')}
                </button>
              </form>
            </div>
            <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#0b2a52]">{t('portal.myRequests')}</h2>
                <button
                  type="button"
                  onClick={() => {
                    clearUserToken()
                    setLoggedIn(false)
                    navigate('/', { replace: true })
                  }}
                  className="rounded-lg bg-[#0b2a52] px-3 py-2 text-xs text-white"
                >
                  {t('auth.logout')}
                </button>
              </div>
              {items.length === 0 ? (
                <p className="text-sm text-[#0b2a52]/70">{t('portal.noRequests')}</p>
              ) : (
                <div className="grid gap-3">
                  {items.map((item) => (
                    <article key={item.id} className="rounded-2xl border border-[#d4af37]/30 p-4">
                      <div className="font-semibold text-[#0b2a52]">{item.studentName}</div>
                      <div className="text-xs text-[#0b2a52]/70">{item.level}</div>
                      <p className="mt-2 text-sm text-[#0b2a52]/85">{item.message}</p>
                      <div className="mt-2 rounded-xl bg-[#fff9ea] px-3 py-2 text-sm text-[#0b2a52]">
                        {item.adminReply || 'Pending admin reply.'}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {status ? (
          <div className="mt-4 rounded-xl border border-[#d4af37]/35 bg-[#fffdf5] px-3 py-2 text-sm text-[#0b2a52]">
            {status}
          </div>
        ) : null}
      </section>
    </>
  )
}

export default UserPortalPage

