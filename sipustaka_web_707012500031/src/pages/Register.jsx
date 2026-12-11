import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import { btnPrimary, cardCls, fieldError, inputCls, labelCls } from '../components/ui.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState(null) // { message, errors }
  const [loading, setLoading] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function onSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await register(form)
      navigate('/login', { state: { registered: true } })
    } catch (err) {
      setError({ message: err.message, errors: err.errors }) // 409 / 422 / server mati
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`mx-auto max-w-md ${cardCls}`}>
      <h1 className="mb-4 text-xl font-bold">Daftar Akun</h1>
      <Alert message={error?.message} errors={error?.errors} />
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className={labelCls}>Nama</label>
          <input name="name" value={form.name} onChange={onChange} className={inputCls} />
          <p className="mt-1 text-xs text-red-600">{fieldError(error?.errors, 'name')}</p>
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input name="email" value={form.email} onChange={onChange} className={inputCls} />
          <p className="mt-1 text-xs text-red-600">{fieldError(error?.errors, 'email')}</p>
        </div>
        <div>
          <label className={labelCls}>Password (min. 8 karakter)</label>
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
          {loading ? 'Memproses...' : 'Daftar'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        Sudah punya akun?{' '}
        <Link to="/login" className="text-indigo-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  )
}
