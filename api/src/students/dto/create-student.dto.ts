import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';


export class CreateStudentDto {


  @ApiProperty({
    example: 'Jean',
    description: 'Prénom de l’élève',
  })
  @IsString()
  firstName: string;



  @ApiProperty({
    example: 'Kalala',
    description: 'Nom de l’élève',
  })
  @IsString()
  lastName: string;



  @ApiProperty({
    example: 'jean@gmail.com',
    required: false,
  })
  @IsOptional()
  @IsEmail()
  email?: string;



  @ApiProperty({
    example: '+243900000000',
    required: false,
  })
  @IsOptional()
  @IsString()
  phone?: string;



  @ApiProperty({
    example: 'cm123456789',
    description: 'Identifiant de la classe',
    required: false,
  })
  @IsOptional()
  @IsString()
  classId?: string;

}