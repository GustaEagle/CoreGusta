import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsUUID, IsNotEmpty } from 'class-validator';

export class AssignUsersDto {
  @ApiProperty({
    example: ['user-uuid-1', 'user-uuid-2'],
    description: 'Array of User IDs to associate with this role',
  })
  @IsArray()
  @IsUUID('4', { each: true })
  @IsNotEmpty()
  userIds: string[];
}
