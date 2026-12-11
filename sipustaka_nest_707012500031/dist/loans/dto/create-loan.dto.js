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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateLoanDto = exports.emptyToNull = exports.FORMAT_TANGGAL = exports.STATUS_PINJAM = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const create_book_dto_1 = require("../../books/dto/create-book.dto");
exports.STATUS_PINJAM = ['Dipinjam', 'Dikembalikan'];
exports.FORMAT_TANGGAL = /^\d{4}-\d{2}-\d{2}$/;
const emptyToNull = ({ value }) => (value === '' ? null : value);
exports.emptyToNull = emptyToNull;
class CreateLoanDto {
    book_id;
    tanggal_pinjam;
    tanggal_kembali;
    status;
}
exports.CreateLoanDto = CreateLoanDto;
__decorate([
    (0, class_transformer_1.Transform)(create_book_dto_1.toNumber),
    (0, class_validator_1.IsNotEmpty)({ message: 'Buku wajib dipilih.' }),
    (0, class_validator_1.IsInt)({ message: 'ID buku harus berupa angka.' }),
    __metadata("design:type", Number)
], CreateLoanDto.prototype, "book_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Tanggal pinjam wajib diisi.' }),
    (0, class_validator_1.Matches)(exports.FORMAT_TANGGAL, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' }),
    (0, class_validator_1.IsISO8601)({ strict: true }, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' }),
    __metadata("design:type", String)
], CreateLoanDto.prototype, "tanggal_pinjam", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(exports.emptyToNull),
    (0, class_validator_1.Matches)(exports.FORMAT_TANGGAL, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' }),
    (0, class_validator_1.IsISO8601)({ strict: true }, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' }),
    __metadata("design:type", Object)
], CreateLoanDto.prototype, "tanggal_kembali", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(exports.STATUS_PINJAM, { message: 'Status harus Dipinjam atau Dikembalikan.' }),
    __metadata("design:type", String)
], CreateLoanDto.prototype, "status", void 0);
//# sourceMappingURL=create-loan.dto.js.map