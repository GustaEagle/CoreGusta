import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermissions) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      throw new ForbiddenException('User session not found');
    }

    if (!user.isActive) {
      throw new ForbiddenException('User is inactive');
    }

    // Check if user has all required permissions
    const userPermissions: string[] = user.permissions || [];
    
    // A special case: Super Admin with '*' or a specific 'admin' role might bypass checks.
    // For now, let's keep it strict and functional as requested.
    const hasPermission = requiredPermissions.every((permission) =>
      userPermissions.includes(permission),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `Insufficient permissions: required ${JSON.stringify(requiredPermissions)}`,
      );
    }

    return true;
  }
}
