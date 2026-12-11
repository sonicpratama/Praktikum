import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../books/book.entity';
import { serializeBook } from '../books/book.serializer';
import { unprocessable } from '../common/validation';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { Loan } from './loan.entity';

// Bentuk JSON sama dengan Laravel: Loan + book + user:{id,name}
function serializeLoan(loan: Loan) {
  const { book, user, ...rest } = loan;
  return {
    ...rest,
    book: book ? serializeBook(book) : null,
    user: user ? { id: user.id, name: user.name } : null,
  };
}

@Injectable()
export class LoansService {
  constructor(
    @InjectRepository(Loan) private readonly loans: Repository<Loan>,
    @InjectRepository(Book) private readonly books: Repository<Book>,
  ) {}

  async findAll() {
    const list = await this.loans.find({
      relations: { book: true, user: true },
      order: { created_at: 'DESC', id: 'DESC' },
    });
    return list.map(serializeLoan);
  }

  async findOne(id: string) {
    return serializeLoan(await this.findLoan(id));
  }

  async create(userId: number, dto: CreateLoanDto) {
    await this.assertBookExists(dto.book_id);
    this.assertTanggal(dto.tanggal_pinjam, dto.tanggal_kembali);

    const loan = await this.loans.save(
      this.loans.create({
        book_id: dto.book_id,
        user_id: userId,
        tanggal_pinjam: dto.tanggal_pinjam,
        tanggal_kembali: dto.tanggal_kembali ?? null,
        status: dto.status ?? 'Dipinjam',
      }),
    );
    return serializeLoan(await this.findLoan(String(loan.id)));
  }

  async update(userId: number, id: string, dto: UpdateLoanDto) {
    const loan = await this.findOwnedLoan(userId, id);

    if (dto.book_id !== undefined) await this.assertBookExists(dto.book_id);
    // Tanggal kembali dibandingkan hanya jika tanggal pinjam ikut dikirim (sama seperti Laravel)
    if (dto.tanggal_pinjam) this.assertTanggal(dto.tanggal_pinjam, dto.tanggal_kembali);

    if (dto.book_id !== undefined) loan.book_id = dto.book_id;
    if (dto.tanggal_pinjam !== undefined) loan.tanggal_pinjam = dto.tanggal_pinjam;
    if (dto.tanggal_kembali !== undefined) loan.tanggal_kembali = dto.tanggal_kembali;
    if (dto.status !== undefined) loan.status = dto.status;

    await this.loans.update(loan.id, {
      book_id: loan.book_id,
      tanggal_pinjam: loan.tanggal_pinjam,
      tanggal_kembali: loan.tanggal_kembali,
      status: loan.status,
    });
    return serializeLoan(await this.findLoan(String(loan.id)));
  }

  async remove(userId: number, id: string) {
    const loan = await this.findOwnedLoan(userId, id);
    await this.loans.delete(loan.id);
    return { message: 'Peminjaman berhasil dihapus' };
  }

  private async assertBookExists(bookId: number) {
    const ada = await this.books.exists({ where: { id: bookId } });
    if (!ada) throw unprocessable('book_id', 'Buku tidak ditemukan.');
  }

  private assertTanggal(pinjam: string, kembali?: string | null) {
    // format YYYY-MM-DD bisa dibandingkan sebagai teks
    if (kembali && kembali < pinjam) {
      throw unprocessable('tanggal_kembali', 'Tanggal kembali tidak boleh sebelum tanggal pinjam.');
    }
  }

  private async findLoan(id: string): Promise<Loan> {
    const loan = /^\d+$/.test(id)
      ? await this.loans.findOne({
          where: { id: Number(id) },
          relations: { book: true, user: true },
        })
      : null;
    if (!loan) throw new NotFoundException('Peminjaman tidak ditemukan');
    return loan;
  }

  // Hanya pemilik peminjaman yang boleh lanjut, selain itu 403
  private async findOwnedLoan(userId: number, id: string): Promise<Loan> {
    const loan = await this.findLoan(id);
    if (loan.user_id !== userId) {
      throw new ForbiddenException('Anda tidak memiliki izin untuk mengubah peminjaman ini');
    }
    return loan;
  }
}
