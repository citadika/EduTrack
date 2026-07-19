import {
  IsEmail,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateTeacherDto {

  @IsString()
  firstName: string;


  @IsString()
  lastName: string;


  @IsEmail()
  email: string;


  @IsOptional()
  @IsString()
  phone?: string;


  @IsOptional()
  @IsString()
  address?: string;


  @IsOptional()
  @IsString()
  subject?: string;
}