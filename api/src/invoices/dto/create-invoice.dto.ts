import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';


export class CreateInvoiceDto {

  @ApiProperty({
    example: 'Frais scolaires 1er trimestre',
    description: 'Nom de la facture',
  })
  @IsString()
  @IsNotEmpty()
  title: string;



  @ApiProperty({
    example: 500,
    description: 'Montant total',
  })
  @IsNumber()
  amount: number;



  @ApiProperty({
    example: '2026-10-30',
    description: 'Date limite de paiement',
  })
  @IsDateString()
  dueDate: Date;



  @ApiProperty({
    example: '2026-2027',
    description: 'Année scolaire',
  })
  @IsString()
  @IsNotEmpty()
  schoolYear: string;



  @ApiProperty({
    example: 'cmrfj7p0g0003ucecfqn59d4t',
    description: 'ID de l’élève',
  })
  @IsString()
  @IsNotEmpty()
  studentId: string;

}