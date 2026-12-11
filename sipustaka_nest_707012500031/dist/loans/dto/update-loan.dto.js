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
exports.UpdateLoanDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const create_book_dto_1 = require("../../books/dto/create-book.dto");
const create_loan_dto_1 = require("./create-loan.dto");
class UpdateLoanDto {
    book_id;
    tanggal_pinjam;
    tanggal_kembali;
    status;
}
exports.UpdateLoanDto = UpdateLoanDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_book_dto_1.toNumber),
    (0, class_validator_1.IsNotEmpty)({ message: 'Buku tidak boleh kosong.' }),
    (0, class_validator_1.IsInt)({ message: 'ID buku harus berupa angka.' }),
    __metadata("design:type", Number)
], UpdateLoanDto.prototype, "book_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Tanggal pinjam tidak boleh kosong.' }),
    (0, class_validator_1.Matches)(create_loan_dto_1.FORMAT_TANGGAL, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' }),
    (0, class_validator_1.IsISO8601)({ strict: true }, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' }),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "tanggal_pinjam", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_loan_dto_1.emptyToNull),
    (0, class_validator_1.Matches)(create_loan_dto_1.FORMAT_TANGGAL, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' }),
    (0, class_validator_1.IsISO8601)({ strict: true }, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' }),
    __metadata("design:type", Object)
], UpdateLoanDto.prototype, "tanggal_kembali", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Status tidak boleh kosong.' }),
    (0, class_validator_1.IsIn)(create_loan_dto_1.STATUS_PINJAM, { message: 'Status harus Dipinjam atau Dikembalikan.' }),
    __metadata("design:type", String)
], UpdateLoanDto.prototype, "status", void 0);
//# sourceMappingURL=update-loan.dto.js.map