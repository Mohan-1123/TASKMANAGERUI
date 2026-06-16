const BASE = 'http://localhost:5000/api/tasks'

function normalize(t) {
  if (!t) return t
  return { ...t, id: t.id ?? t._id }
}

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const getTasks = () =>
  request(BASE).then((data) => {
    const list = data.tasks ?? data
    return Array.isArray(list) ? list.map(normalize) : []
  })

export const createTask = (task) =>
  request(BASE, { method: 'POST', body: JSON.stringify(task) })
    .then((data) => normalize(data.task ?? data))

export const updateTask = (id, updates) =>
  request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(updates) })
    .then((data) => normalize(data.task ?? data))

export const deleteTask = (id) =>
  request(`${BASE}/${id}`, { method: 'DELETE' })
