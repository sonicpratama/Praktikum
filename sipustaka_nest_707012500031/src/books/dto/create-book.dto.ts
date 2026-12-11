import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

const tahunSekarang = new Date().getFullYear();

// multipart/form-data mengirim semua nilai sebagai teks -> ubah angka dulu
export const toNumber = ({ value }: { value: any }) =>
  typeof value === 'string' && value.trim() !== '' ? Number(value) : value;

export class CreateBookDto {
  @IsNotEmpty({ message: 'Judul wajib diisi.' })
  @IsString({ message: 'Judul harus berupa teks.' })
  @MaxLength(200, { message: 'Judul maksimal 200 karakter.' })
  judul: string;

  @IsNotEmpty({ message: 'Penulis wajib diisi.' })
  @IsString({ message: 'Penulis harus berupa teks.' })
  @MaxLength(150, { message: 'Penulis maksimal 150 karakter.' })
  penulis: string;

  @IsNotEmpty({ message: 'Penerbit wajib diisi.' })
  @IsString({ message: 'Penerbit harus berupa teks.' })
  @MaxLength(150, { message: 'Penerbit maksimal 150 karakter.' })
  penerbit: string;

  @Transform(toNumber)
  @IsNotEmpty({ message: 'Tahun terbit wajib diisi.' })
  @IsInt({ message: 'Tahun terbit harus berupa angka.' })
  @Min(1000, { message: `Tahun terbit harus antara 1000 dan ${tahunSekarang}.` })
  @Max(tahunSekarang, { message: `Tahun terbit harus antara 1000 dan ${tahunSekarang}.` })
  tahun_terbit: number;

  @Transform(toNumber)
  @IsNotEmpty({ message: 'Stok wajib diisi.' })
  @IsInt({ message: 'Stok harus berupa angka.' })
  @Min(0, { message: 'Stok tidak boleh kurang dari 0.' })
  stok: number;
}
