import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { logout as apiLogout, getMe } from '../api/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)

  
  useEffect(() => {
    getMe()
      .then((data) => {
        const u = data.user ?? data
        setUser(u && (u._id || u.id || u.email) ? u : null)
      })
      .catch(() => setUser(null))
      .finally(() => setChecking(false))
  }, [])

  const login = useCallback((userData) => {
    setUser(userData)
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiLogout()
    } catch {
      console.log("error")
    }
    setUser(null)
  }, [])

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-400 text-sm">Loading…</p>
      </div>
    )
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
