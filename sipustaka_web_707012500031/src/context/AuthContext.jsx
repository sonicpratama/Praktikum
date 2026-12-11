import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { apiRequest, getToken, removeToken, setToken } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // true selama token diperiksa ke /auth/me

  // Saat halaman dimuat ulang: jika ada token, periksa ke GET /api/auth/me
  useEffect(() => {
    async function restoreSession() {
      if (!getToken()) {
        setLoading(false)
        return
      }
      try {
        setUser(await apiRequest('/auth/me'))
      } catch (err) {
        // 401 -> token sudah dihapus oleh apiRequest. Error lain (server mati): token dibiarkan.
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    restoreSession()
  }, [])

  // Token ditolak di tengah penggunaan -> otomatis keluar
  useEffect(() => {
    const onUnauthorized = () => setUser(null)
    window.addEventListener('auth:unauthorized', onUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', onUnauthorized)
  }, [])

  const register = useCallback(
    (data) => apiRequest('/auth/register', { method: 'POST', body: data }),
    [],
  )

  const login = useCallback(async (email, password) => {
    const res = await apiRequest('/auth/login', { method: 'POST', body: { email, password } })
    setToken(res.access_token)
    setUser(res.user)
    return res
  }, [])

  const logout = useCallback(async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } catch {
      // tetap keluar di sisi client walaupun server gagal dihubungi
    }
    removeToken()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
