import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly usersService: UsersService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'super-secret-key-change-me-in-production',
    });
  }

  async validate(payload: any) {
    const user = await this.usersService.findOne(payload.sub);
    
    if (!user) {
      throw new UnauthorizedException();
    }

    if (!user.isActive) {
      throw new UnauthorizedException('User is inactive');
    }

    // Flatten permissions and add to the user object for the request
    const permissions = this.flattenPermissions(user);
    
    return { ...user, permissions };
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
