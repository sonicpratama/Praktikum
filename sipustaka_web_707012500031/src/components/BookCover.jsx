import { useState } from 'react'
import { coverUrl } from '../api/client.js'

// Sampul dimuat dari GET /api/books/{id}/cover. Jika belum ada, tampil placeholder.
export default function BookCover({ book, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!book.cover_url || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-200 text-4xl text-slate-400 ${className}`}
      >
        📘
      </div>
    )
  }

  return (
    <img
      src={coverUrl(book.id, book.updated_at)}
      alt={`Sampul ${book.judul}`}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
