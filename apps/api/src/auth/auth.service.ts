import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(dto: LoginDto) {
    const email = process.env.ADMIN_EMAIL ?? 'admin@negosud.local';
    const password = process.env.ADMIN_PASSWORD ?? 'admin123';
    if (dto.email !== email || dto.password !== password) {
      throw new UnauthorizedException('Identifiants incorrects');
    }
    const payload = { sub: dto.email, type: 'backoffice' };
    const access_token = this.jwtService.sign(payload);
    return { access_token };
  }
}
