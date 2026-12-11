import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Token kosong / salah / kedaluwarsa -> 401 { message: 'Unauthenticated.' }
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any) {
    if (err || !user) throw new UnauthorizedException('Unauthenticated.');
    return user;
  }
}
