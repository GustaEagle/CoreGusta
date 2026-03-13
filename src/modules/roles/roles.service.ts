import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { AssignPermissionsDto } from './dto/assign-permissions.dto';
import { AssignUsersDto } from './dto/assign-users.dto';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createRoleDto: CreateRoleDto) {
    const existingRole = await this.prisma.role.findUnique({
      where: { name: createRoleDto.name },
    });

    if (existingRole) {
      throw new ConflictException(`Role "${createRoleDto.name}" already exists`);
    }

    return this.prisma.role.create({
      data: createRoleDto,
    });
  }

  async findAll() {
    return this.prisma.role.findMany({
      include: {
        permissions: {
          include: { permission: true },
        },
      },
    });
  }

  async findOne(id: string) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        permissions: {
          include: { permission: true },
        },
      },
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    return role;
  }

  async assignPermissions(id: string, dto: AssignPermissionsDto) {
    await this.findOne(id);

    await this.prisma.rolePermission.deleteMany({
      where: { roleId: id },
    });

    const data = dto.permissionIds.map((pId: string) => ({
      roleId: id,
      permissionId: pId,
    }));

    await this.prisma.rolePermission.createMany({
      data,
    });

    return this.findOne(id);
  }

  async assignUsers(id: string, dto: AssignUsersDto) {
    await this.findOne(id);

    await this.prisma.userRole.deleteMany({
      where: { roleId: id },
    });

    const data = dto.userIds.map((uId: string) => ({
      userId: uId,
      roleId: id,
    }));

    await this.prisma.userRole.createMany({
      data,
    });

    return this.findOne(id);
  }
}
