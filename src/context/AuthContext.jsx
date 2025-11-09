import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api, { setAuthToken } from '../utils/api.js'

const AuthContext = createContext(null)

const LOCAL_USER_KEY = 'chsf_user'
const TOKEN_KEY = 'chsf_token'

function getLocalUser() {
  try { return JSON.parse(localStorage.getItem(LOCAL_USER_KEY)) } catch { return null }
}

function setLocalUser(user) {
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user))
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) setAuthToken(token)
    if (!token) {
      const local = getLocalUser()
      setUser(local)
      setLoading(false)
      return
    }
    ;(async () => {
      try {
        const { data } = await api.get('/users/me')
        setUser(data.user)
      } catch {
        setAuthToken(null)
        localStorage.removeItem(TOKEN_KEY)
        setUser(getLocalUser())
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  async function signup({ name, email, password }) {
    try {
      const { data } = await api.post('/auth/signup', { name, email, password })
      localStorage.setItem(TOKEN_KEY, data.token)
      setAuthToken(data.token)
      setUser(data.user)
      toast.success('Account created')
      return true
    } catch (e) {
      toast.error(e?.response?.data?.error || 'Signup failed')
      return false
    }
  }

  async function login({ email, password }) {
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem(TOKEN_KEY, data.token)
      setAuthToken(data.token)
      setUser(data.user)
      toast.success('Logged in')
      return true
    } catch (e) {
      toast.error(e?.response?.data?.error || 'Login failed')
      return false
    }
  }

  async function logout() {
    try {
      localStorage.removeItem(TOKEN_KEY)
      setAuthToken(null)
      setUser(null)
      toast.success('Logged out')
    } catch {
      toast.error('Logout failed')
    }
  }

  async function updateProfileInfo({ displayName, photoURL }) {
    try {
      const { data } = await api.put('/users/profile', { displayName, photoURL })
      setUser(data.user)
      toast.success('Profile updated')
      return true
    } catch {
      toast.error('Update failed')
      return false
    }
  }

  async function deleteAccount() {
    try {
      await api.delete('/users/account')
      localStorage.removeItem(TOKEN_KEY)
      setAuthToken(null)
      setUser(null)
      toast.success('Account deleted')
      return true
    } catch {
      toast.error('Delete failed')
      return false
    }
  }

  const value = { user, loading, signup, login, logout, updateProfileInfo, deleteAccount }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}


