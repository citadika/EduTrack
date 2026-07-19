import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';



export class CreateEnrollmentDto {



  @ApiProperty({
    example: 'cmrfj7p0g0003ucecfqn59d4t',
    description: 'Identifiant de l élève',
  })
  @IsString()
  @IsNotEmpty()
  studentId:string;




  @ApiProperty({
    example: 'cmrfj7p0g0003ucecfqn59d4t',
    description: 'Identifiant de la classe',
  })
  @IsString()
  @IsNotEmpty()
  classId:string;




  @ApiProperty({
    example:'2026-2027',
    description:'Année scolaire',
  })
  @IsString()
  @IsNotEmpty()
  schoolYear:string;



}