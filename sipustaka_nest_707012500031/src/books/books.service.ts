import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync } from 'fs';
import { unlink, writeFile } from 'fs/promises';
import { extname, join } from 'path';
import { Repository } from 'typeorm';
import { Loan } from '../loans/loan.entity';
import { Book } from './book.entity';
import { serializeBook } from './book.serializer';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

export const COVER_DIR = join(process.cwd(), 'uploads', 'covers');

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book) private readonly books: Repository<Book>,
    @InjectRepository(Loan) private readonly loans: Repository<Loan>,
  ) {
    mkdirSync(COVER_DIR, { recursive: true });
  }

  async findAll() {
    const list = await this.books.find({ order: { created_at: 'DESC', id: 'DESC' } });
    return list.map(serializeBook);
  }

  async findOne(id: string) {
    return serializeBook(await this.findBook(id));
  }

  async create(dto: CreateBookDto, file?: Express.Multer.File) {
    const book = this.books.create({ ...dto, cover: null });
    if (file) book.cover = await this.saveCover(file);
    return serializeBook(await this.books.save(book));
  }

  async update(id: string, dto: UpdateBookDto, file?: Express.Multer.File) {
    const book = await this.findBook(id);
    const coverLama = book.cover;

    // Hanya field yang benar-benar dikirim yang diubah
    for (const [key, value] of Object.entries(dto)) {
      if (value !== undefined) (book as any)[key] = value;
    }
    if (file) book.cover = await this.saveCover(file);

    await this.books.save(book);
    if (file) await this.deleteCover(coverLama);

    return serializeBook(await this.findBook(id));
  }

  async remove(id: string) {
    const book = await this.findBook(id);

    const punyaPinjaman = await this.loans.exists({ where: { book_id: book.id } });
    if (punyaPinjaman) {
      throw new ConflictException(
        'Buku tidak dapat dihapus karena memiliki riwayat peminjaman',
      );
    }

    await this.deleteCover(book.cover);
    await this.books.remove(book);
    return { message: 'Buku berhasil dihapus' };
  }

  // Mengembalikan path file sampul di disk
  async coverPath(id: string) {
    const book = await this.findBook(id);
    const path = book.cover ? join(COVER_DIR, book.cover) : null;
    if (!path || !existsSync(path)) throw new NotFoundException('Sampul tidak ditemukan');
    return path;
  }

  private async findBook(id: string): Promise<Book> {
    const book = /^\d+$/.test(id) ? await this.books.findOneBy({ id: Number(id) }) : null;
    if (!book) throw new NotFoundException('Buku tidak ditemukan');
    return book;
  }

  private async saveCover(file: Express.Multer.File): Promise<string> {
    const name = `${randomUUID()}${extname(file.originalname).toLowerCase()}`;
    await writeFile(join(COVER_DIR, name), file.buffer);
    return name;
  }

  private async deleteCover(name: string | null) {
    if (!name) return;
    await unlink(join(COVER_DIR, name)).catch(() => undefined);
  }
}
