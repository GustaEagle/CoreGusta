import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;

    const isMatch = await bcrypt.compare(pass, user.passwordHash);
    if (!isMatch) return null;

    if (!user.isActive) {
      throw new ForbiddenException('User is inactive');
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...result } = user;
    return result;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      // Flatten permissions for the token or keep it light and fetch on guard
      // For performance in modular architecture, flattening permissions can be good
      // but if permissions are many, fetching in guard is better.
      // Let's flatten them here for simplicity in the guard.
    };

    const permissions = this.flattenPermissions(user);

    return {
      access_token: this.jwtService.sign({ ...payload, permissions }),
      user,
    };
  }

  async register(registerDto: RegisterDto) {
    return this.usersService.create(registerDto);
  }

  private flattenPermissions(user: any): string[] {
    const permissions = new Set<string>();
    user.roles?.forEach((ur: any) => {
      ur.role?.permissions?.forEach((rp: any) => {
        if (rp.permission?.code) {
          permissions.add(rp.permission.code);
        }
      });
    });
    return Array.from(permissions);
  }
}
