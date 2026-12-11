import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiRequest, coverUrl } from '../api/client.js'
import Alert from '../components/Alert.jsx'
import { btnGray, btnPrimary, cardCls, fieldError, inputCls, labelCls } from '../components/ui.js'

const MAX_SIZE = 2 * 1024 * 1024 // 2 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png']

// true  = file yang salah ditolak di browser sebelum dikirim.
// false = file tetap dikirim agar validasi 422 dari server bisa diuji/di-screenshot.
const CHECK_COVER_IN_BROWSER = true

const empty = { judul: '', penulis: '', penerbit: '', tahun_terbit: '', stok: '' }

export default function BookForm() {
  const { id } = useParams() // ada = mode ubah
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState(empty)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [existingCover, setExistingCover] = useState(null)
  const [fileError, setFileError] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)

  // Mode ubah: isi form dengan data buku
  useEffect(() => {
    if (!isEdit) return
    async function load() {
      try {
        const b = await apiRequest(`/books/${id}`)
        setForm({
          judul: b.judul,
          penulis: b.penulis,
          penerbit: b.penerbit,
          tahun_terbit: b.tahun_terbit,
          stok: b.stok,
        })
        if (b.cover_url) setExistingCover(coverUrl(b.id, b.updated_at))
      } catch (err) {
        setError({ message: err.message })
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id, isEdit])

  // Bersihkan URL pratinjau agar tidak bocor memori
  useEffect(() => {
    return () => preview && URL.revokeObjectURL(preview)
  }, [preview])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function onFileChange(e) {
    const f = e.target.files[0]
    setFileError(null)
    setFile(null)
    setPreview(null)
    if (!f) return

    if (CHECK_COVER_IN_BROWSER) {
      if (!ALLOWED_TYPES.includes(f.type)) {
        setFileError('Format sampul harus jpg, jpeg, atau png.')
        e.target.value = ''
        return
      }
      if (f.size > MAX_SIZE) {
        setFileError('Ukuran sampul maksimal 2 MB.')
        e.target.value = ''
        return
      }
    }
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError(null)
    setSaving(true)

    // Sampul dikirim bersama data lain memakai FormData
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, v))
    if (file) fd.append('cover', file)

    try {
      if (isEdit) {
        // Laravel/Nest membaca multipart hanya pada POST -> POST + _method=PATCH
        fd.append('_method', 'PATCH')
        await apiRequest(`/books/${id}`, { method: 'POST', body: fd })
        navigate(`/buku/${id}`)
      } else {
        const created = await apiRequest('/books', { method: 'POST', body: fd })
        navigate(`/buku/${created.id}`)
      }
    } catch (err) {
      setError({ message: err.message, errors: err.errors }) // 401 / 422 / server mati
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-slate-500">Memuat...</p>

  const shownCover = preview || existingCover

  return (
    <div className={`mx-auto max-w-xl ${cardCls}`}>
      <h1 className="mb-4 text-xl font-bold">{isEdit ? 'Ubah Buku' : 'Tambah Buku'}</h1>
      <Alert message={error?.message} errors={error?.errors} />

      <form onSubmit={onSubmit} className="space-y-3">
        {[
          ['judul', 'Judul', 'text'],
          ['penulis', 'Penulis', 'text'],
          ['penerbit', 'Penerbit', 'text'],
          ['tahun_terbit', 'Tahun terbit', 'number'],
          ['stok', 'Stok', 'number'],
        ].map(([name, label, type]) => (
          <div key={name}>
            <label className={labelCls}>{label}</label>
            <input type={type} name={name} value={form[name]} onChange={onChange} className={inputCls} />
            <p className="mt-1 text-xs text-red-600">{fieldError(error?.errors, name)}</p>
          </div>
        ))}

        <div>
          <label className={labelCls}>Sampul (jpg, jpeg, png — maks. 2 MB)</label>
          <input
            type="file"
            accept={CHECK_COVER_IN_BROWSER ? '.jpg,.jpeg,.png' : undefined}
            onChange={onFileChange}
            className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-indigo-700"
          />
          <p className="mt-1 text-xs text-red-600">
            {fileError || fieldError(error?.errors, 'cover')}
          </p>
          {shownCover && (
            <div className="mt-2">
              <p className="mb-1 text-xs text-slate-500">
                {preview ? 'Pratinjau sampul baru:' : 'Sampul saat ini:'}
              </p>
              <img src={shownCover} alt="Pratinjau sampul" className="h-40 rounded-lg border object-cover" />
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-2">
          <button disabled={saving} className={btnPrimary}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
          <Link to={isEdit ? `/buku/${id}` : '/'} className={btnGray}>
            Batal
          </Link>
        </div>
      </form>
    </div>
  )
}
