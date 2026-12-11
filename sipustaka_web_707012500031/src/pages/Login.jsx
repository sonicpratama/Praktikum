import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import { btnPrimary, cardCls, fieldError, inputCls, labelCls } from '../components/ui.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  // Setelah login, kembali ke halaman yang tadinya dituju
  const from = location.state?.from?.pathname || '/'

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function onSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate(from, { replace: true })
    } catch (err) {
      setError({ message: err.message, errors: err.errors }) // 401 / 422 / server mati
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`mx-auto max-w-md ${cardCls}`}>
      <h1 className="mb-4 text-xl font-bold">Login</h1>
      {location.state?.registered && !error && (
        <Alert type="success" message="Registrasi berhasil. Silakan login." />
      )}
      <Alert message={error?.message} errors={error?.errors} />
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className={labelCls}>Email</label>
          <input name="email" value={form.email} onChange={onChange} className={inputCls} />
          <p className="mt-1 text-xs text-red-600">{fieldError(error?.errors, 'email')}</p>
        </div>
        <div>
          <label className={labelCls}>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            className={inputCls}
          />
          <p className="mt-1 text-xs text-red-600">{fieldError(error?.errors, 'password')}</p>
        </div>
        <button disabled={loading} className={`${btnPrimary} w-full`}>
          {loading ? 'Memproses...' : 'Login'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        Belum punya akun?{' '}
        <Link to="/register" className="text-indigo-600 hover:underline">
          Daftar
        </Link>
      </p>
    </div>
  )
}
