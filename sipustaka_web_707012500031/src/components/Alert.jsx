// Menampilkan pesan error / sukses, termasuk daftar error validasi 422 per field
export default function Alert({ type = 'error', message, errors, onClose }) {
  if (!message) return null
  const style =
    type === 'error'
      ? 'border-red-300 bg-red-50 text-red-800'
      : 'border-green-300 bg-green-50 text-green-800'

  const list = errors ? Object.values(errors).flat() : []

  return (
    <div className={`mb-4 rounded-lg border p-3 text-sm ${style}`} role="alert">
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium">{message}</p>
        {onClose && (
          <button onClick={onClose} className="text-lg leading-none opacity-60 hover:opacity-100">
            ×
          </button>
        )}
      </div>
      {list.length > 0 && (
        <ul className="mt-1 list-disc pl-5">
          {list.map((msg, i) => (
            <li key={i}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
