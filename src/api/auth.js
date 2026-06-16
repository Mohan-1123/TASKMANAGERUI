const BASE = 'http://localhost:5000/api/auth'

async function request(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const signup = (name, email, password) =>
  request(`${BASE}/register`, { name, email, password })

export const login = (email, password) =>
  request(`${BASE}/login`, { email, password })

export const logout = () =>
  fetch('http://localhost:5000/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  })

export const getMe = async () => {
  const res = await fetch('http://localhost:5000/api/auth/me', {
    credentials: 'include',
  })
  if (!res.ok) throw new Error('Not authenticated')
  return res.json()
}
