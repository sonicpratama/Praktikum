import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Book } from '../books/book.entity';
import { Loan } from '../loans/loan.entity';
import { User } from '../users/user.entity';

// Mengisi data contoh satu kali saja (hanya jika tabel users masih kosong)
@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Book) private readonly books: Repository<Book>,
    @InjectRepository(Loan) private readonly loans: Repository<Loan>,
  ) {}

  async onApplicationBootstrap() {
    if ((await this.users.count()) > 0) return;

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
}
