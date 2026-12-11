import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.users.exists({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email sudah terdaftar');

    const user = await this.users.save(
      this.users.create({
        name: dto.name,
        email: dto.email,
        password: await bcrypt.hash(dto.password, 10),
      }),
    );

    return {
      message: 'Registrasi berhasil',
      user: { id: user.id, name: user.name, email: user.email },
    };
  }

  async login(dto: LoginDto) {
    // password bersifat select:false, jadi diminta khusus lewat addSelect
    const user = await this.users
      .createQueryBuilder('u')
      .addSelect('u.password')
      .where('u.email = :email', { email: dto.email })
      .getOne();

    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const token = await this.jwt.signAsync({ sub: user.id, email: user.email });

    return {
      message: 'Login berhasil',
      token_type: 'Bearer',
      access_token: token,
      user: { id: user.id, name: user.name, email: user.email },
    };
  }
}
