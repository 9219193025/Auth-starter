import { createContext, useContext, useEffect, useState } from 'react'
import api from '../lib/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem('user')
    return s ? JSON.parse(s) : null
  })

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }, [user])

  const login = (token, user) => {
    setToken(token); setUser(user)
  }
  const logout = () => {
    setToken(''); setUser(null)
  }

  // attach token for all requests
  useEffect(() => {
    const id = api.interceptors.request.use(cfg => {
      if (token) cfg.headers.Authorization = `Bearer ${token}`
      return cfg
    })
    return () => api.interceptors.request.eject(id)
  }, [token])

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
