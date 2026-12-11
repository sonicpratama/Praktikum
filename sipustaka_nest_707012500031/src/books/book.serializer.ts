import { Book } from './book.entity';

// Bentuk JSON sama dengan Laravel: field cover disembunyikan, cover_url ditambahkan
export function serializeBook(book: Book) {
  const { cover, loans, ...rest } = book as any;
  const base = process.env.APP_URL ?? 'http://localhost:3000';
  return {
    ...rest,
    cover_url: cover ? `${base}/api/books/${book.id}/cover` : null,
  };
}
