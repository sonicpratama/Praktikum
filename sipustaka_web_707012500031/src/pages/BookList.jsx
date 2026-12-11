import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import BookCover from '../components/BookCover.jsx'
import { btnDanger, btnGray, btnPrimary, cardCls } from '../components/ui.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function BookList() {
  const { user } = useAuth()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  async function loadBooks() {
    setLoading(true)
    setError(null)
    try {
      setBooks(await apiRequest('/books'))
    } catch (err) {
      setError(err.message) // termasuk "server mati"
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  async function handleDelete(book) {
    if (!window.confirm(`Hapus buku "${book.judul}"?`)) return
    setError(null)
    setSuccess(null)
    try {
      const res = await apiRequest(`/books/${book.id}`, { method: 'DELETE' })
      setSuccess(res?.message || 'Buku berhasil dihapus')
      setBooks((list) => list.filter((b) => b.id !== book.id))
    } catch (err) {
      setError(err.message) // contoh 409: buku punya riwayat peminjaman
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Daftar Buku</h1>
        {user && (
          <Link to="/buku/tambah" className={btnPrimary}>
            + Tambah Buku
          </Link>
        )}
      </div>

      <Alert message={error} onClose={() => setError(null)} />
      <Alert type="success" message={success} onClose={() => setSuccess(null)} />

      {error && !books.length && (
        <button onClick={loadBooks} className={btnGray}>
          Coba lagi
        </button>
      )}
      {loading && <p className="text-slate-500">Memuat buku...</p>}
      {!loading && !error && books.length === 0 && (
        <p className="text-slate-500">Belum ada buku.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => (
          <div key={book.id} className={`${cardCls} flex flex-col !p-0 overflow-hidden`}>
            <BookCover book={book} className="h-44 w-full" />
            <div className="flex flex-1 flex-col p-4">
              <h2 className="font-semibold">{book.judul}</h2>
              <p className="text-sm text-slate-600">{book.penulis}</p>
              <p className="text-xs text-slate-500">
                {book.penerbit} • {book.tahun_terbit} • Stok: {book.stok}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to={`/buku/${book.id}`} className={btnGray}>
                  Detail
                </Link>
                {user && (
                  <>
                    <Link to={`/buku/${book.id}/ubah`} className={btnGray}>
                      Ubah
                    </Link>
                    <button onClick={() => handleDelete(book)} className={btnDanger}>
                      Hapus
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
