import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import BookDetail from './pages/BookDetail.jsx'
import BookForm from './pages/BookForm.jsx'
import BookList from './pages/BookList.jsx'
import LoanList from './pages/LoanList.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Navbar />
      <main className="mx-auto max-w-5xl p-4">
        <Routes>
          {/* Publik */}
          <Route path="/" element={<BookList />} />
          <Route path="/buku/:id" element={<BookDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Wajib login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/buku/tambah" element={<BookForm />} />
            <Route path="/buku/:id/ubah" element={<BookForm />} />
            <Route path="/peminjaman" element={<LoanList />} />
          </Route>

          <Route path="*" element={<p className="p-6 text-center">Halaman tidak ditemukan.</p>} />
        </Routes>
      </main>
    </div>
  )
}
