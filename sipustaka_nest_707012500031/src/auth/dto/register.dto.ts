import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Nama wajib diisi.' })
  @IsString({ message: 'Nama harus berupa teks.' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter.' })
  name: string;

  @IsNotEmpty({ message: 'Email wajib diisi.' })
  @IsEmail({}, { message: 'Format email tidak valid.' })
  email: string;

  @IsNotEmpty({ message: 'Password wajib diisi.' })
  @IsString({ message: 'Password harus berupa teks.' })
  @MinLength(8, { message: 'Password minimal 8 karakter.' })
  password: string;
}
