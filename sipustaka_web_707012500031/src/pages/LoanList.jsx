import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { apiRequest } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import { btnDanger, btnGray, cardCls } from '../components/ui.js'
import { useAuth } from '../context/AuthContext.jsx'

const today = () => new Date().toLocaleDateString('en-CA')

export default function LoanList() {
  const { user } = useAuth()
  const location = useLocation()
  const [loans, setLoans] = useState([])
  const [tab, setTab] = useState('mine') // mine | all
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(location.state?.success || null)
  const [busyId, setBusyId] = useState(null)

  async function loadLoans() {
    setLoading(true)
    try {
      setLoans(await apiRequest('/loans'))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLoans()
  }, [])

  // Tab "Milik saya" menyaring peminjaman berdasarkan user yang login
  const visible = tab === 'mine' ? loans.filter((l) => l.user_id === user.id) : loans

  async function handleReturn(loan) {
    setError(null)
    setSuccess(null)
    setBusyId(loan.id)
    try {
      const updated = await apiRequest(`/loans/${loan.id}`, {
        method: 'PATCH',
        body: { status: 'Dikembalikan', tanggal_kembali: today() },
      })
      setLoans((list) => list.map((l) => (l.id === loan.id ? updated : l)))
      setSuccess('Status peminjaman diubah menjadi Dikembalikan.')
    } catch (err) {
      setError(err.message) // contoh 403: bukan peminjaman milik sendiri
    } finally {
      setBusyId(null)
    }
  }

  async function handleDelete(loan) {
    if (!window.confirm('Hapus peminjaman ini?')) return
    setError(null)
    setSuccess(null)
    setBusyId(loan.id)
    try {
      const res = await apiRequest(`/loans/${loan.id}`, { method: 'DELETE' })
      setLoans((list) => list.filter((l) => l.id !== loan.id))
      setSuccess(res?.message || 'Peminjaman berhasil dihapus')
    } catch (err) {
      setError(err.message) // contoh 403 / 404
    } finally {
      setBusyId(null)
    }
  }

  const tabCls = (active) =>
    `rounded-lg px-4 py-2 text-sm font-medium ${
      active ? 'bg-indigo-600 text-white' : 'bg-white hover:bg-slate-50'
    }`

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Peminjaman</h1>

      <div className="mb-4 flex gap-2">
        <button onClick={() => setTab('mine')} className={tabCls(tab === 'mine')}>
          Milik saya
        </button>
        <button onClick={() => setTab('all')} className={tabCls(tab === 'all')}>
          Semua peminjaman
        </button>
      </div>

      <Alert message={error} onClose={() => setError(null)} />
      <Alert type="success" message={success} onClose={() => setSuccess(null)} />

      {loading && <p className="text-slate-500">Memuat peminjaman...</p>}
      {!loading && visible.length === 0 && (
        <p className="text-slate-500">
          Belum ada peminjaman.{' '}
          <Link to="/" className="text-indigo-600 hover:underline">
            Pilih buku untuk dipinjam
          </Link>
        </p>
      )}

      {visible.length > 0 && (
        <div className={`${cardCls} overflow-x-auto !p-0`}>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3">Buku</th>
                <th className="p-3">Peminjam</th>
                <th className="p-3">Tgl pinjam</th>
                <th className="p-3">Tgl kembali</th>
                <th className="p-3">Status</th>
                <th className="p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((loan) => (
                <tr key={loan.id} className="border-t border-slate-100">
                  <td className="p-3 font-medium">{loan.book?.judul}</td>
                  <td className="p-3">
                    {loan.user?.name}
                    {loan.user_id === user.id && (
                      <span className="ml-1 text-xs text-indigo-600">(Anda)</span>
                    )}
                  </td>
                  <td className="p-3">{loan.tanggal_pinjam}</td>
                  <td className="p-3">{loan.tanggal_kembali || '-'}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        loan.status === 'Dipinjam'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {loan.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {loan.status === 'Dipinjam' && (
                        <button
                          disabled={busyId === loan.id}
                          onClick={() => handleReturn(loan)}
                          className={btnGray}
                        >
                          Dikembalikan
                        </button>
                      )}
                      <button
                        disabled={busyId === loan.id}
                        onClick={() => handleDelete(loan)}
                        className={btnDanger}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === 'all' && (
        <p className="mt-3 text-xs text-slate-500">
          Tab ini dipakai untuk menguji hak akses: mengubah/menghapus peminjaman milik pengguna lain
          akan ditolak server dengan kode 403.
        </p>
      )}
    </div>
  )
}
