import { IsString } from 'class-validator';

export class AssignParentDto {

  @IsString()
  parentId: string;

}