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
exports.UpdateBookDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const create_book_dto_1 = require("./create-book.dto");
const tahunSekarang = new Date().getFullYear();
class UpdateBookDto {
    judul;
    penulis;
    penerbit;
    tahun_terbit;
    stok;
}
exports.UpdateBookDto = UpdateBookDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Judul tidak boleh kosong.' }),
    (0, class_validator_1.IsString)({ message: 'Judul harus berupa teks.' }),
    (0, class_validator_1.MaxLength)(200, { message: 'Judul maksimal 200 karakter.' }),
    __metadata("design:type", String)
], UpdateBookDto.prototype, "judul", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Penulis tidak boleh kosong.' }),
    (0, class_validator_1.IsString)({ message: 'Penulis harus berupa teks.' }),
    (0, class_validator_1.MaxLength)(150, { message: 'Penulis maksimal 150 karakter.' }),
    __metadata("design:type", String)
], UpdateBookDto.prototype, "penulis", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Penerbit tidak boleh kosong.' }),
    (0, class_validator_1.IsString)({ message: 'Penerbit harus berupa teks.' }),
    (0, class_validator_1.MaxLength)(150, { message: 'Penerbit maksimal 150 karakter.' }),
    __metadata("design:type", String)
], UpdateBookDto.prototype, "penerbit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_book_dto_1.toNumber),
    (0, class_validator_1.IsNotEmpty)({ message: 'Tahun terbit tidak boleh kosong.' }),
    (0, class_validator_1.IsInt)({ message: 'Tahun terbit harus berupa angka.' }),
    (0, class_validator_1.Min)(1000, { message: `Tahun terbit harus antara 1000 dan ${tahunSekarang}.` }),
    (0, class_validator_1.Max)(tahunSekarang, { message: `Tahun terbit harus antara 1000 dan ${tahunSekarang}.` }),
    __metadata("design:type", Number)
], UpdateBookDto.prototype, "tahun_terbit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(create_book_dto_1.toNumber),
    (0, class_validator_1.IsNotEmpty)({ message: 'Stok tidak boleh kosong.' }),
    (0, class_validator_1.IsInt)({ message: 'Stok harus berupa angka.' }),
    (0, class_validator_1.Min)(0, { message: 'Stok tidak boleh kurang dari 0.' }),
    __metadata("design:type", Number)
], UpdateBookDto.prototype, "stok", void 0);
//# sourceMappingURL=update-book.dto.js.map