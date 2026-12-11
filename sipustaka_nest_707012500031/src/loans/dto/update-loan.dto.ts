import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsISO8601, IsNotEmpty, IsOptional, Matches } from 'class-validator';
import { toNumber } from '../../books/dto/create-book.dto';
import { emptyToNull, FORMAT_TANGGAL, STATUS_PINJAM } from './create-loan.dto';

export class UpdateLoanDto {
  @IsOptional()
  @Transform(toNumber)
  @IsNotEmpty({ message: 'Buku tidak boleh kosong.' })
  @IsInt({ message: 'ID buku harus berupa angka.' })
  book_id?: number;

  @IsOptional()
  @IsNotEmpty({ message: 'Tanggal pinjam tidak boleh kosong.' })
  @Matches(FORMAT_TANGGAL, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' })
  @IsISO8601({ strict: true }, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' })
  tanggal_pinjam?: string;

  @IsOptional()
  @Transform(emptyToNull)
  @Matches(FORMAT_TANGGAL, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' })
  @IsISO8601({ strict: true }, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' })
  tanggal_kembali?: string | null;

  @IsOptional()
  @IsNotEmpty({ message: 'Status tidak boleh kosong.' })
  @IsIn(STATUS_PINJAM, { message: 'Status harus Dipinjam atau Dikembalikan.' })
  status?: string;
}
