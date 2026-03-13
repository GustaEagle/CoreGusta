import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsUUID, IsNotEmpty } from 'class-validator';

export class AssignRolesDto {
  @ApiProperty({
    example: ['role-uuid-1'],
    description: 'Array of Role IDs to associate with this user',
  })
  @IsArray()
  @IsUUID('4', { each: true })
  @IsNotEmpty()
  roleIds: string[];
}
