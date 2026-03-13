import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, Matches } from 'class-validator';

export class CreatePermissionDto {
  @ApiProperty({ example: 'users.read', description: 'Permission string code' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z]+\.[a-z]+$/ , { message: 'Code must follow pattern "object.action"' })
  code: string;

  @ApiProperty({ example: 'Allows reading users', description: 'Permission description' })
  @IsString()
  @IsNotEmpty()
  description: string;
}
