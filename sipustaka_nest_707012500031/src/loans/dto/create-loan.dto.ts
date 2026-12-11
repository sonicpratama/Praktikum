import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsISO8601, IsNotEmpty, IsOptional, Matches } from 'class-validator';
import { toNumber } from '../../books/dto/create-book.dto';

export const STATUS_PINJAM = ['Dipinjam', 'Dikembalikan'];
export const FORMAT_TANGGAL = /^\d{4}-\d{2}-\d{2}$/;
// "" dari form dianggap kosong (null), seperti Laravel
export const emptyToNull = ({ value }: { value: any }) => (value === '' ? null : value);

export class CreateLoanDto {
  @Transform(toNumber)
  @IsNotEmpty({ message: 'Buku wajib dipilih.' })
  @IsInt({ message: 'ID buku harus berupa angka.' })
  book_id: number;

  @IsNotEmpty({ message: 'Tanggal pinjam wajib diisi.' })
  @Matches(FORMAT_TANGGAL, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' })
  @IsISO8601({ strict: true }, { message: 'Tanggal pinjam harus berformat YYYY-MM-DD.' })
  tanggal_pinjam: string;

  @IsOptional()
  @Transform(emptyToNull)
  @Matches(FORMAT_TANGGAL, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' })
  @IsISO8601({ strict: true }, { message: 'Tanggal kembali harus berformat YYYY-MM-DD.' })
  tanggal_kembali?: string | null;

  @IsOptional()
  @IsIn(STATUS_PINJAM, { message: 'Status harus Dipinjam atau Dikembalikan.' })
  status?: string;
}
