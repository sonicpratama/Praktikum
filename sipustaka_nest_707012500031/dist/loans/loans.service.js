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
exports.LoansService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const book_entity_1 = require("../books/book.entity");
const book_serializer_1 = require("../books/book.serializer");
const validation_1 = require("../common/validation");
const loan_entity_1 = require("./loan.entity");
function serializeLoan(loan) {
    const { book, user, ...rest } = loan;
    return {
        ...rest,
        book: book ? (0, book_serializer_1.serializeBook)(book) : null,
        user: user ? { id: user.id, name: user.name } : null,
    };
}
let LoansService = class LoansService {
    loans;
    books;
    constructor(loans, books) {
        this.loans = loans;
        this.books = books;
    }
    async findAll() {
        const list = await this.loans.find({
            relations: { book: true, user: true },
            order: { created_at: 'DESC', id: 'DESC' },
        });
        return list.map(serializeLoan);
    }
    async findOne(id) {
        return serializeLoan(await this.findLoan(id));
    }
    async create(userId, dto) {
        await this.assertBookExists(dto.book_id);
        this.assertTanggal(dto.tanggal_pinjam, dto.tanggal_kembali);
        const loan = await this.loans.save(this.loans.create({
            book_id: dto.book_id,
            user_id: userId,
            tanggal_pinjam: dto.tanggal_pinjam,
            tanggal_kembali: dto.tanggal_kembali ?? null,
            status: dto.status ?? 'Dipinjam',
        }));
        return serializeLoan(await this.findLoan(String(loan.id)));
    }
    async update(userId, id, dto) {
        const loan = await this.findOwnedLoan(userId, id);
        if (dto.book_id !== undefined)
            await this.assertBookExists(dto.book_id);
        if (dto.tanggal_pinjam)
            this.assertTanggal(dto.tanggal_pinjam, dto.tanggal_kembali);
        if (dto.book_id !== undefined)
            loan.book_id = dto.book_id;
        if (dto.tanggal_pinjam !== undefined)
            loan.tanggal_pinjam = dto.tanggal_pinjam;
        if (dto.tanggal_kembali !== undefined)
            loan.tanggal_kembali = dto.tanggal_kembali;
        if (dto.status !== undefined)
            loan.status = dto.status;
        await this.loans.update(loan.id, {
            book_id: loan.book_id,
            tanggal_pinjam: loan.tanggal_pinjam,
            tanggal_kembali: loan.tanggal_kembali,
            status: loan.status,
        });
        return serializeLoan(await this.findLoan(String(loan.id)));
    }
    async remove(userId, id) {
        const loan = await this.findOwnedLoan(userId, id);
        await this.loans.delete(loan.id);
        return { message: 'Peminjaman berhasil dihapus' };
    }
    async assertBookExists(bookId) {
        const ada = await this.books.exists({ where: { id: bookId } });
        if (!ada)
            throw (0, validation_1.unprocessable)('book_id', 'Buku tidak ditemukan.');
    }
    assertTanggal(pinjam, kembali) {
        if (kembali && kembali < pinjam) {
            throw (0, validation_1.unprocessable)('tanggal_kembali', 'Tanggal kembali tidak boleh sebelum tanggal pinjam.');
        }
    }
    async findLoan(id) {
        const loan = /^\d+$/.test(id)
            ? await this.loans.findOne({
                where: { id: Number(id) },
                relations: { book: true, user: true },
            })
            : null;
        if (!loan)
            throw new common_1.NotFoundException('Peminjaman tidak ditemukan');
        return loan;
    }
    async findOwnedLoan(userId, id) {
        const loan = await this.findLoan(id);
        if (loan.user_id !== userId) {
            throw new common_1.ForbiddenException('Anda tidak memiliki izin untuk mengubah peminjaman ini');
        }
        return loan;
    }
};
exports.LoansService = LoansService;
exports.LoansService = LoansService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(loan_entity_1.Loan)),
    __param(1, (0, typeorm_1.InjectRepository)(book_entity_1.Book)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], LoansService);
//# sourceMappingURL=loans.service.js.map