"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksService = exports.COVER_DIR = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const crypto_1 = require("crypto");
const fs_1 = require("fs");
const promises_1 = require("fs/promises");
const path_1 = require("path");
const typeorm_2 = require("typeorm");
const loan_entity_1 = require("../loans/loan.entity");
const book_entity_1 = require("./book.entity");
const book_serializer_1 = require("./book.serializer");
exports.COVER_DIR = (0, path_1.join)(process.cwd(), 'uploads', 'covers');
let BooksService = class BooksService {
    books;
    loans;
    constructor(books, loans) {
        this.books = books;
        this.loans = loans;
        (0, fs_1.mkdirSync)(exports.COVER_DIR, { recursive: true });
    }
    async findAll() {
        const list = await this.books.find({ order: { created_at: 'DESC', id: 'DESC' } });
        return list.map(book_serializer_1.serializeBook);
    }
    async findOne(id) {
        return (0, book_serializer_1.serializeBook)(await this.findBook(id));
    }
    async create(dto, file) {
        const book = this.books.create({ ...dto, cover: null });
        if (file)
            book.cover = await this.saveCover(file);
        return (0, book_serializer_1.serializeBook)(await this.books.save(book));
    }
    async update(id, dto, file) {
        const book = await this.findBook(id);
        const coverLama = book.cover;
        for (const [key, value] of Object.entries(dto)) {
            if (value !== undefined)
                book[key] = value;
        }
        if (file)
            book.cover = await this.saveCover(file);
        await this.books.save(book);
        if (file)
            await this.deleteCover(coverLama);
        return (0, book_serializer_1.serializeBook)(await this.findBook(id));
    }
    async remove(id) {
        const book = await this.findBook(id);
        const punyaPinjaman = await this.loans.exists({ where: { book_id: book.id } });
        if (punyaPinjaman) {
            throw new common_1.ConflictException('Buku tidak dapat dihapus karena memiliki riwayat peminjaman');
        }
        await this.deleteCover(book.cover);
        await this.books.remove(book);
        return { message: 'Buku berhasil dihapus' };
    }
    async coverPath(id) {
        const book = await this.findBook(id);
        const path = book.cover ? (0, path_1.join)(exports.COVER_DIR, book.cover) : null;
        if (!path || !(0, fs_1.existsSync)(path))
            throw new common_1.NotFoundException('Sampul tidak ditemukan');
        return path;
    }
    async findBook(id) {
        const book = /^\d+$/.test(id) ? await this.books.findOneBy({ id: Number(id) }) : null;
        if (!book)
            throw new common_1.NotFoundException('Buku tidak ditemukan');
        return book;
    }
    async saveCover(file) {
        const name = `${(0, crypto_1.randomUUID)()}${(0, path_1.extname)(file.originalname).toLowerCase()}`;
        await (0, promises_1.writeFile)((0, path_1.join)(exports.COVER_DIR, name), file.buffer);
        return name;
    }
    async deleteCover(name) {
        if (!name)
            return;
        await (0, promises_1.unlink)((0, path_1.join)(exports.COVER_DIR, name)).catch(() => undefined);
    }
};
exports.BooksService = BooksService;
exports.BooksService = BooksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(book_entity_1.Book)),
    __param(1, (0, typeorm_1.InjectRepository)(loan_entity_1.Loan)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], BooksService);
//# sourceMappingURL=books.service.js.map