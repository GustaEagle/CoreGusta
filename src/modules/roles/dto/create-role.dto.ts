import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({ example: 'admin', description: 'Unique role name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'System Administrator with full access', description: 'Role description', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
