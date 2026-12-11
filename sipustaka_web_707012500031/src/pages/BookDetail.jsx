import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiRequest } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import BookCover from '../components/BookCover.jsx'
import {
  btnDanger, btnGray, btnPrimary, cardCls, fieldError, inputCls, labelCls,
} from '../components/ui.js'
import { useAuth } from '../context/AuthContext.jsx'

const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD

export default function BookDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null) // { message, errors }
  const [tanggalPinjam, setTanggalPinjam] = useState(today())
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        setBook(await apiRequest(`/books/${id}`))
      } catch (err) {
        setError({ message: err.message }) // 404 / server mati
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  async function handleBorrow(e) {
    e.preventDefault()
    setError(null)
    setSaving(true)
    try {
      await apiRequest('/loans', {
        method: 'POST',
        body: { book_id: book.id, tanggal_pinjam: tanggalPinjam },
      })
      navigate('/peminjaman', { state: { success: `Buku "${book.judul}" berhasil dipinjam.` } })
    } catch (err) {
      setError({ message: err.message, errors: err.errors })
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Hapus buku "${book.judul}"?`)) return
    setError(null)
    try {
      await apiRequest(`/books/${book.id}`, { method: 'DELETE' })
      navigate('/')
    } catch (err) {
      setError({ message: err.message }) // 409 jika punya riwayat peminjaman
    }
  }

  if (loading) return <p className="text-slate-500">Memuat...</p>
  if (!book)
    return (
      <div>
        <Alert message={error?.message} />
        <Link to="/" className={btnGray}>
          ← Kembali
        </Link>
      </div>
    )

  return (
    <div className={cardCls}>
      <Alert message={error?.message} errors={error?.errors} />
      <div className="flex flex-col gap-6 sm:flex-row">
        <BookCover book={book} className="h-72 w-full rounded-lg sm:w-52" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{book.judul}</h1>
          <dl className="mt-3 space-y-1 text-sm">
            <div><dt className="inline font-medium">Penulis: </dt><dd className="inline">{book.penulis}</dd></div>
            <div><dt className="inline font-medium">Penerbit: </dt><dd className="inline">{book.penerbit}</dd></div>
            <div><dt className="inline font-medium">Tahun terbit: </dt><dd className="inline">{book.tahun_terbit}</dd></div>
            <div><dt className="inline font-medium">Stok: </dt><dd className="inline">{book.stok}</dd></div>
          </dl>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/" className={btnGray}>← Kembali</Link>
            {user && (
              <>
                <Link to={`/buku/${book.id}/ubah`} className={btnGray}>Ubah</Link>
                <button onClick={handleDelete} className={btnDanger}>Hapus</button>
              </>
            )}
          </div>

          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h2 className="mb-2 font-semibold">Pinjam buku ini</h2>
            {user ? (
              <form onSubmit={handleBorrow} className="flex flex-wrap items-end gap-3">
                <div>
                  <label className={labelCls}>Tanggal pinjam</label>
                  <input
                    type="date"
                    value={tanggalPinjam}
                    onChange={(e) => setTanggalPinjam(e.target.value)}
                    className={inputCls}
                  />
                  <p className="mt-1 text-xs text-red-600">
                    {fieldError(error?.errors, 'tanggal_pinjam')}
                  </p>
                </div>
                <button disabled={saving} className={btnPrimary}>
                  {saving ? 'Memproses...' : 'Pinjam'}
                </button>
              </form>
            ) : (
              <p className="text-sm">
                Silakan{' '}
                <Link to="/login" className="text-indigo-600 hover:underline">login</Link>{' '}
                untuk meminjam buku.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
