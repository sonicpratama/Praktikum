import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { toNumber } from './create-book.dto';

const tahunSekarang = new Date().getFullYear();

// Semua field opsional, tetapi jika dikirim tidak boleh kosong
export class UpdateBookDto {
  @IsOptional()
  @IsNotEmpty({ message: 'Judul tidak boleh kosong.' })
  @IsString({ message: 'Judul harus berupa teks.' })
  @MaxLength(200, { message: 'Judul maksimal 200 karakter.' })
  judul?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Penulis tidak boleh kosong.' })
  @IsString({ message: 'Penulis harus berupa teks.' })
  @MaxLength(150, { message: 'Penulis maksimal 150 karakter.' })
  penulis?: string;

  @IsOptional()
  @IsNotEmpty({ message: 'Penerbit tidak boleh kosong.' })
  @IsString({ message: 'Penerbit harus berupa teks.' })
  @MaxLength(150, { message: 'Penerbit maksimal 150 karakter.' })
  penerbit?: string;

  @IsOptional()
  @Transform(toNumber)
  @IsNotEmpty({ message: 'Tahun terbit tidak boleh kosong.' })
  @IsInt({ message: 'Tahun terbit harus berupa angka.' })
  @Min(1000, { message: `Tahun terbit harus antara 1000 dan ${tahunSekarang}.` })
  @Max(tahunSekarang, { message: `Tahun terbit harus antara 1000 dan ${tahunSekarang}.` })
  tahun_terbit?: number;

  @IsOptional()
  @Transform(toNumber)
  @IsNotEmpty({ message: 'Stok tidak boleh kosong.' })
  @IsInt({ message: 'Stok harus berupa angka.' })
  @Min(0, { message: 'Stok tidak boleh kurang dari 0.' })
  stok?: number;
}
