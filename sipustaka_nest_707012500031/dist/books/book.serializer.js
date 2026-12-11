"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serializeBook = serializeBook;
function serializeBook(book) {
    const { cover, loans, ...rest } = book;
    const base = process.env.APP_URL ?? 'http://localhost:3000';
    return {
        ...rest,
        cover_url: cover ? `${base}/api/books/${book.id}/cover` : null,
    };
}
//# sourceMappingURL=book.serializer.js.map