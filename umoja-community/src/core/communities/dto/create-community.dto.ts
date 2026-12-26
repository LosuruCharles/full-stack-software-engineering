import { IsIn, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import type { CommunityType } from '../community.interface';

export class CreateCommunityDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsIn(['public', 'private'])
  type: CommunityType;
}