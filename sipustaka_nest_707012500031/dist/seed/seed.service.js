"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const bcrypt = __importStar(require("bcryptjs"));
const typeorm_2 = require("typeorm");
const book_entity_1 = require("../books/book.entity");
const loan_entity_1 = require("../loans/loan.entity");
const user_entity_1 = require("../users/user.entity");
let SeedService = class SeedService {
    users;
    books;
    loans;
    constructor(users, books, loans) {
        this.users = users;
        this.books = books;
        this.loans = loans;
    }
    async onApplicationBootstrap() {
        if ((await this.users.count()) > 0)
            return;
        const password = await bcrypt.hash('password123', 10);
        const [budi, sari] = await this.users.save([
            this.users.create({ name: 'Budi', email: 'budi@mail.com', password }),
            this.users.create({ name: 'Sari', email: 'sari@mail.com', password }),
        ]);
        const [b1, b2] = await this.books.save([
            this.books.create({ judul: 'Laskar Pelangi', penulis: 'Andrea Hirata', penerbit: 'Bentang Pustaka', tahun_terbit: 2005, stok: 5, cover: null }),
            this.books.create({ judul: 'Bumi Manusia', penulis: 'Pramoedya Ananta Toer', penerbit: 'Hasta Mitra', tahun_terbit: 1980, stok: 3, cover: null }),
            this.books.create({ judul: 'Negeri 5 Menara', penulis: 'Ahmad Fuadi', penerbit: 'Gramedia', tahun_terbit: 2009, stok: 4, cover: null }),
            this.books.create({ judul: 'Pulang', penulis: 'Tere Liye', penerbit: 'Republika', tahun_terbit: 2015, stok: 2, cover: null }),
        ]);
        await this.loans.save([
            this.loans.create({ book_id: b1.id, user_id: budi.id, tanggal_pinjam: '2026-12-01', tanggal_kembali: null, status: 'Dipinjam' }),
            this.loans.create({ book_id: b2.id, user_id: sari.id, tanggal_pinjam: '2026-12-03', tanggal_kembali: null, status: 'Dipinjam' }),
        ]);
        console.log('\nData contoh dibuat. Akun siap pakai (password sama: password123):');
        console.log('  - budi@mail.com');
        console.log('  - sari@mail.com\n');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(book_entity_1.Book)),
    __param(2, (0, typeorm_1.InjectRepository)(loan_entity_1.Loan)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map