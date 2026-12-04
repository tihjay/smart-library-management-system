import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private users = [];

  constructor(
    private readonly jwtService: JwtService,
  ) {}

  async register(body: any) {
    const hashedPassword = await bcrypt.hash(
      body.password,
      10,
    );

    const user = {
      id: this.users.length + 1,
      email: body.email,
      password: hashedPassword,
      role: body.role || 'LIBRARIAN',
    };

    this.users.push(user);

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }

  async login(body: any) {
    const user = this.users.find(
      (u) => u.email === body.email,
    );

    if (!user) {
      throw new UnauthorizedException(
        'User not found',
      );
    }

    const valid = await bcrypt.compare(
      body.password,
      user.password,
    );

    if (!valid) {
      throw new UnauthorizedException(
        'Invalid credentials',
      );
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token:
        this.jwtService.sign(payload),
    };
  }
}