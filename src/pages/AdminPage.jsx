import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { useI18n } from '../i18n/I18nProvider'
import {
  clearStoredToken,
  deleteMessage,
  fetchAdminRegistrations,
  fetchMessages,
  getStoredToken,
  loginAdmin,
  replyToRegistration,
  setStoredToken,
  updateAdminCredentials,
} from '../utils/api'

function formatDate(isoDate) {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'Unknown date'
  return date.toLocaleString()
}

function AdminPage() {
  const { language } = useI18n()
  const navigate = useNavigate()
  const isFr = language === 'fr'
  const [credentials, setCredentials] = useState({
    username: '',
    email: '',
    password: '',
  })
  const [loggedIn, setLoggedIn] = useState(false)
  const [messages, setMessages] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [registrations, setRegistrations] = useState([])
  const [replyDrafts, setReplyDrafts] = useState({})
  const [changeForm, setChangeForm] = useState({
    username: '',
    email: '',
    currentPassword: '',
    newPassword: '',
  })

  function resetToLoginState() {
    clearStoredToken()
    setLoggedIn(false)
    setMessages([])
    setRegistrations([])
    setReplyDrafts({})
  }

  async function loadAdminDashboard(token) {
    const [messagesData, registrationsData] = await Promise.all([
      fetchMessages(token),
      fetchAdminRegistrations(token),
    ])
    setMessages(messagesData.messages || [])
    setRegistrations(registrationsData.items || [])
  }

  useEffect(() => {
    const token = getStoredToken()
    if (!token) return

    setLoggedIn(true)
    loadAdminDashboard(token).catch(() => {
      resetToLoginState()
    })
  }, [])

  function handleChangeForm(event) {
    const { name, value } = event.target
    setChangeForm((prev) => ({ ...prev, [name]: value }))
  }

  async function refreshMessages() {
    const token = getStoredToken()
    if (!token) return

    try {
      const data = await fetchMessages(token)
      setMessages(data.messages || [])
    } catch (requestError) {
      resetToLoginState()
      setError(requestError.message || 'Session expired. Please login again.')
    }
  }

  async function refreshRegistrations() {
    const token = getStoredToken()
    if (!token) return

    try {
      const data = await fetchAdminRegistrations(token)
      setRegistrations(data.items || [])
    } catch (requestError) {
      resetToLoginState()
      setError(requestError.message || 'Session expired. Please login again.')
    }
  }

  async function handleLogin(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const data = await loginAdmin(credentials)
      setStoredToken(data.token)
      setLoggedIn(true)
      setChangeForm((prev) => ({
        ...prev,
        username: data.admin?.username || '',
        email: data.admin?.email || '',
      }))
      await loadAdminDashboard(data.token)
    } catch (requestError) {
      setError(requestError.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  async function handleCredentialUpdate(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const token = getStoredToken()
      const data = await updateAdminCredentials(changeForm, token)
      setStoredToken(data.token)
      setSuccess('Admin credentials updated successfully.')
      setChangeForm({
        username: data.admin?.username || '',
        email: data.admin?.email || '',
        currentPassword: '',
        newPassword: '',
      })
    } catch (requestError) {
      setError(requestError.message || 'Unable to update credentials.')
    } finally {
      setLoading(false)
    }
  }

  const messageStats = useMemo(
    () => ({
      total: messages.length,
      withEmail: messages.filter((item) => item.email?.trim()).length,
      withPhone: messages.filter((item) => item.phoneNumber?.trim()).length,
    }),
    [messages],
  )

  function handleLoginInput(event) {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  function handleLogout() {
    resetToLoginState()
    setSuccess('')
    setError('')
    setCredentials({
      username: '',
      email: '',
      password: '',
    })
    navigate('/admissions', { replace: true })
  }

  async function handleDelete(id) {
    const token = getStoredToken()
    if (!token) return
    try {
      await deleteMessage(id, token)
      await refreshMessages()
    } catch (requestError) {
      setError(requestError.message || 'Unable to delete message.')
    }
  }

  async function handleReply(registrationId) {
    const reply = String(replyDrafts[registrationId] || '').trim()
    if (!reply) {
      setError('Reply text is required.')
      return
    }
    try {
      await replyToRegistration(registrationId, reply, getStoredToken())
      setReplyDrafts((prev) => ({ ...prev, [registrationId]: '' }))
      await refreshRegistrations()
      setSuccess('Reply saved.')
    } catch (requestError) {
      setError(requestError.message || 'Unable to save reply.')
    }
  }

  return (
    <>
      <PageHero
        title={isFr ? 'Portail Admin' : 'Admin Portal'}
        subtitle={
          isFr
            ? "Acces securise pour consulter les messages et demandes d'inscription."
            : 'Secure access for admissions staff to review all parent messages.'
        }
      />
      <section className="mx-auto max-w-6xl px-4 py-10">
        {!loggedIn ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-[#d4af37]/35 bg-white p-6 shadow-sm">
            <div className="text-lg font-semibold text-[#0b2a52]">Admin Login</div>
            <p className="mt-1 text-sm text-[#0b2a52]/75">
              Login with username, email, and password to view all messages.
            </p>
            <form className="mt-5 grid gap-3" onSubmit={handleLogin}>
              <input
                name="username"
                value={credentials.username}
                onChange={handleLoginInput}
                placeholder="Username"
                className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
              />
              <input
                name="email"
                value={credentials.email}
                onChange={handleLoginInput}
                placeholder="Admin email"
                className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
              />
              <input
                name="password"
                value={credentials.password}
                onChange={handleLoginInput}
                type="password"
                placeholder="Password"
                className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
              />
              {error ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </div>
              ) : null}
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-[#0b2a52] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a2242]"
              >
                {loading ? 'Logging in...' : 'Login as Admin'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#d4af37]/35 bg-white p-5 shadow-sm">
              <div>
                <div className="text-lg font-semibold text-[#0b2a52]">
                  Admissions Message Center
                </div>
                <div className="text-sm text-[#0b2a52]/75">
                  Manage all messages from the contact form.
                </div>
              </div>
              <div className="flex gap-2">
                <Link
                  to="/contact"
                  className="rounded-xl border border-[#d4af37]/45 bg-[#fff9ea] px-4 py-2 text-sm font-semibold text-[#0b2a52]"
                >
                  Open Contact Form
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl bg-[#0b2a52] px-4 py-2 text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#d4af37]/35 bg-white p-4">
                <div className="text-xs text-[#0b2a52]/75">Total messages</div>
                <div className="mt-1 text-2xl font-bold text-[#0b2a52]">
                  {messageStats.total}
                </div>
              </div>
              <div className="rounded-2xl border border-[#d4af37]/35 bg-white p-4">
                <div className="text-xs text-[#0b2a52]/75">With email</div>
                <div className="mt-1 text-2xl font-bold text-[#0b2a52]">
                  {messageStats.withEmail}
                </div>
              </div>
              <div className="rounded-2xl border border-[#d4af37]/35 bg-white p-4">
                <div className="text-xs text-[#0b2a52]/75">With phone</div>
                <div className="mt-1 text-2xl font-bold text-[#0b2a52]">
                  {messageStats.withPhone}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-[#0b2a52]">
                Change Admin Credentials
              </div>
              <p className="mt-1 text-xs text-[#0b2a52]/75">
                Use your current password to update username, email and password.
              </p>
              <form
                className="mt-4 grid gap-3 sm:grid-cols-2"
                onSubmit={handleCredentialUpdate}
              >
                <input
                  name="username"
                  value={changeForm.username}
                  onChange={handleChangeForm}
                  placeholder="New username"
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                />
                <input
                  name="email"
                  value={changeForm.email}
                  onChange={handleChangeForm}
                  placeholder="New email"
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                />
                <input
                  name="currentPassword"
                  value={changeForm.currentPassword}
                  onChange={handleChangeForm}
                  type="password"
                  placeholder="Current password"
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                />
                <input
                  name="newPassword"
                  value={changeForm.newPassword}
                  onChange={handleChangeForm}
                  type="password"
                  placeholder="New password"
                  className="w-full rounded-xl border border-[#d4af37]/30 bg-white px-4 py-3 text-sm text-[#0b2a52] outline-none ring-[#d4af37]/35 focus:ring-4"
                />
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-xl bg-[#0b2a52] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a2242]"
                  >
                    {loading ? 'Saving...' : 'Update Admin Credentials'}
                  </button>
                </div>
              </form>
              {success ? (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                  {success}
                </div>
              ) : null}
              {error ? (
                <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </div>
              ) : null}
            </div>

            <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-[#0b2a52]">
                School Registration Requests
              </div>
              {registrations.length === 0 ? (
                <div className="mt-3 rounded-xl border border-[#d4af37]/25 bg-[#fffdf5] px-3 py-4 text-sm text-[#0b2a52]/75">
                  No registration requests yet.
                </div>
              ) : (
                <div className="mt-3 grid gap-3">
                  {registrations.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-[#d4af37]/30 bg-[#fffdf8] p-4"
                    >
                      <div className="text-sm font-semibold text-[#0b2a52]">
                        {item.studentName} ({item.level})
                      </div>
                      <div className="text-xs text-[#0b2a52]/70">
                        User: {item.userFullName} - {item.userEmail}
                      </div>
                      <div className="mt-2 text-sm text-[#0b2a52]/85">{item.message}</div>
                      <div className="mt-3 rounded-xl border border-[#d4af37]/25 bg-white p-3">
                        <div className="text-xs font-semibold text-[#0b2a52]">
                          Admin Reply
                        </div>
                        <div className="mt-1 text-sm text-[#0b2a52]/80">
                          {item.adminReply || 'No reply yet.'}
                        </div>
                      </div>
                      <div className="mt-3 grid gap-2">
                        <textarea
                          value={replyDrafts[item.id] || ''}
                          onChange={(event) =>
                            setReplyDrafts((prev) => ({
                              ...prev,
                              [item.id]: event.target.value,
                            }))
                          }
                          className="min-h-[90px] rounded-xl border border-[#d4af37]/35 px-3 py-2 text-sm text-[#0b2a52]"
                          placeholder="Write a reply for this user..."
                        />
                        <button
                          type="button"
                          onClick={() => handleReply(item.id)}
                          className="w-fit rounded-lg bg-[#0b2a52] px-3 py-2 text-xs font-semibold text-white"
                        >
                          Save Reply
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#d4af37]/35 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-[#0b2a52]">All Messages</div>
              {messages.length === 0 ? (
                <div className="mt-3 rounded-xl border border-[#d4af37]/25 bg-[#fffdf5] px-3 py-4 text-sm text-[#0b2a52]/75">
                  No messages yet. Once families submit the contact form, they
                  will appear here.
                </div>
              ) : (
                <div className="mt-4 grid gap-3">
                  {messages.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-[#d4af37]/30 bg-[#fffdf8] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-[#0b2a52]">
                            {item.fullName}
                          </h3>
                          <div className="text-xs text-[#0b2a52]/70">
                            {formatDate(item.submittedAt)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                      <div className="mt-3 grid gap-1 text-sm text-[#0b2a52]/85 sm:grid-cols-2">
                        <div>
                          <span className="font-medium">Phone:</span>{' '}
                          {item.phoneNumber}
                        </div>
                        <div>
                          <span className="font-medium">Email:</span> {item.email}
                        </div>
                      </div>
                      <p className="mt-3 rounded-xl bg-white px-3 py-2 text-sm text-[#0b2a52]/90">
                        {item.message}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  )
}

export default AdminPage

