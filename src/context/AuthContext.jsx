/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo, useState } from 'react'
import { mockUsers } from '../data/mockData'

const USER_KEY = 'korean_learning_user'
export const AuthContext = createContext(null)

function readStoredUser() {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredUser())

  const login = ({ email, password }) => {
    if (!email || !password) return false
    const existingUser = mockUsers.find((item) => item.email === email)
    const profile =
      existingUser ?? {
        id: `u_${Date.now()}`,
        name: email.split('@')[0],
        email,
        avatar: email.slice(0, 1).toUpperCase(),
      }
    localStorage.setItem(USER_KEY, JSON.stringify(profile))
    setUser(profile)
    return true
  }

  const register = ({ name, email, password }) => {
    if (!name || !email || !password) return false
    const profile = {
      id: `u_${Date.now()}`,
      name,
      email,
      avatar: name.slice(0, 1).toUpperCase(),
    }
    localStorage.setItem(USER_KEY, JSON.stringify(profile))
    setUser(profile)
    return true
  }

  const logout = () => {
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
