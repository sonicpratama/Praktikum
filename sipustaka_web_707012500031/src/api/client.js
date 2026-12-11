export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/, '')
const TOKEN_KEY = 'sipustaka_token'

// ---------- Token (localStorage) ----------
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const removeToken = () => localStorage.removeItem(TOKEN_KEY)

// ---------- Error API ----------
export class ApiError extends Error {
  constructor(message, status, errors = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status // 0 = server tidak terjangkau
    this.errors = errors // { field: [pesan, ...] } untuk 422
  }
}

const DEFAULT_MESSAGES = {
  401: 'Sesi berakhir atau Anda belum login. Silakan login kembali.',
  403: 'Anda tidak memiliki izin untuk melakukan aksi ini.',
  404: 'Data tidak ditemukan.',
  409: 'Terjadi konflik data.',
  422: 'Data yang dikirim tidak valid.',
}

// Alamat gambar sampul (endpoint publik, tanpa token). `v` untuk memaksa refresh cache.
export const coverUrl = (id, v) =>
  `${API_URL}/books/${id}/cover${v ? `?v=${encodeURIComponent(v)}` : ''}`

/**
 * Satu-satunya fungsi untuk semua request ke API.
 * apiRequest('/books')
 * apiRequest('/loans', { method: 'POST', body: { ... } })
 * apiRequest('/books', { method: 'POST', body: formData })   // FormData (upload sampul)
 */
export async function apiRequest(path, { method = 'GET', body, headers = {} } = {}) {
  const token = getToken()
  const isFormData = body instanceof FormData

  const finalHeaders = { Accept: 'application/json', ...headers }
  if (token) finalHeaders.Authorization = `Bearer ${token}`
  // FormData: biarkan browser mengisi Content-Type + boundary sendiri
  if (body && !isFormData) finalHeaders['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: finalHeaders,
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    })
  } catch {
    // fetch gagal total: server mati / jaringan putus / CORS ditolak
    throw new ApiError(
      'Tidak dapat terhubung ke server. Pastikan API sedang berjalan dan coba lagi.',
      0,
    )
  }

  // Baca isi respons (bisa kosong / bukan JSON)
  let data = null
  const text = await response.text()
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
  }

  if (response.ok) return data

  const { status } = response
  const message = data?.message || DEFAULT_MESSAGES[status] || `Terjadi kesalahan (kode ${status}).`

  // 401 saat membawa token = token tidak berlaku -> beri tahu AuthContext
  if (status === 401 && token && path !== '/auth/login') {
    removeToken()
    window.dispatchEvent(new Event('auth:unauthorized'))
  }

  // 403, 404, 409, 422 dan lainnya: lempar ApiError, ditampilkan oleh halaman
  throw new ApiError(message, status, status === 422 ? data?.errors ?? null : null)
}
