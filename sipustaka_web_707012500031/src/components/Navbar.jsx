import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const linkClass = ({ isActive }) =>
  `rounded px-3 py-1.5 text-sm ${isActive ? 'bg-white/20' : 'hover:bg-white/10'}`

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <header className="bg-indigo-700 text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <Link to="/" className="mr-4 text-lg font-bold">
          📚 SiPustaka
        </Link>
        <NavLink to="/" end className={linkClass}>
          Buku
        </NavLink>
        {user && (
          <NavLink to="/peminjaman" className={linkClass}>
            Peminjaman
          </NavLink>
        )}

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm">Halo, {user.name}</span>
              <button
                onClick={handleLogout}
                className="rounded bg-white/20 px-3 py-1.5 text-sm hover:bg-white/30"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                Daftar
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
