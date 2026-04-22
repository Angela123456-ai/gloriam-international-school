const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'
const ADMIN_TOKEN_KEY = 'gloriam_admin_token'
const USER_TOKEN_KEY = 'gloriam_user_token'

function buildHeaders(token) {
  const headers = {
    'Content-Type': 'application/json',
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, options)
  } catch (networkError) {
    throw new Error('Cannot reach backend API. Start both apps with: npm run dev:all')
  }

  const text = await response.text()
  let data = {}
  try {
    data = text ? JSON.parse(text) : {}
  } catch {
    data = {}
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        'API route not found. Restart backend in backend folder to load latest endpoints.',
      )
    }
    throw new Error(data.message || `Request failed (${response.status}).`)
  }

  return data
}

export function getStoredToken() {
  return localStorage.getItem(ADMIN_TOKEN_KEY) || ''
}

export function setStoredToken(token) {
  localStorage.setItem(ADMIN_TOKEN_KEY, token)
}

export function clearStoredToken() {
  localStorage.removeItem(ADMIN_TOKEN_KEY)
}

export function getUserToken() {
  return localStorage.getItem(USER_TOKEN_KEY) || ''
}

export function setUserToken(token) {
  localStorage.setItem(USER_TOKEN_KEY, token)
}

export function clearUserToken() {
  localStorage.removeItem(USER_TOKEN_KEY)
}

export async function loginAdmin(credentials) {
  return request('/auth/login', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(credentials),
  })
}

export async function updateAdminCredentials(payload, token) {
  return request('/auth/credentials', {
    method: 'PUT',
    headers: buildHeaders(token),
    body: JSON.stringify(payload),
  })
}

export async function createMessage(payload) {
  return request('/messages', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function fetchMessages(token) {
  return request('/messages', {
    method: 'GET',
    headers: buildHeaders(token),
  })
}

export async function deleteMessage(id, token) {
  return request(`/messages/${id}`, {
    method: 'DELETE',
    headers: buildHeaders(token),
  })
}

export async function fetchAdminRegistrations(token) {
  return request('/registrations', {
    method: 'GET',
    headers: buildHeaders(token),
  })
}

export async function replyToRegistration(id, adminReply, token) {
  return request(`/registrations/${id}/reply`, {
    method: 'PUT',
    headers: buildHeaders(token),
    body: JSON.stringify({ adminReply }),
  })
}

export async function registerUser(payload) {
  return request('/user/register', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function loginUser(payload) {
  return request('/user/login', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function forgotUserPassword(payload) {
  return request('/user/forgot-password', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function resetUserPassword(payload) {
  return request('/user/reset-password', {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(payload),
  })
}

export async function createSchoolRegistration(payload, token) {
  return request('/registrations', {
    method: 'POST',
    headers: buildHeaders(token),
    body: JSON.stringify(payload),
  })
}

export async function fetchMyRegistrations(token) {
  return request('/registrations/my', {
    method: 'GET',
    headers: buildHeaders(token),
  })
}
