import {
  IsNotEmpty,
  IsString,
} from 'class-validator';

import {
  ApiProperty,
} from '@nestjs/swagger';



export class CreateClassDto {


  @ApiProperty({
    example: '6ème A',
    description: 'Nom de la classe',
  })

  @IsString()

  @IsNotEmpty()

  name: string;




  @ApiProperty({
    example: '6ème',
    description: 'Niveau scolaire',
  })

  @IsString()

  @IsNotEmpty()

  level: string;




  @ApiProperty({
    example: '2026-2027',
    description: 'Année scolaire',
  })

  @IsString()

  @IsNotEmpty()

  schoolYear: string;


}