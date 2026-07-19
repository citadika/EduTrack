import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';


import {
  PaymentMethod,
} from '@prisma/client';



export class CreatePaymentDto {



  @ApiProperty({
    example: 500,
    description: 'Montant payé',
  })
  @IsNumber()
  amount: number;





  @ApiProperty({
    example: 'MOBILE_MONEY',
    enum: PaymentMethod,
    description: 'Mode de paiement',
  })
  @IsEnum(PaymentMethod)
  method: PaymentMethod;





  @ApiPropertyOptional({
    example: 'Paiement frais scolaires premier trimestre',
    description: 'Description du paiement',
  })
  @IsOptional()
  @IsString()
  description?: string;





  @ApiProperty({
    example: 'cmr123456789',
    description: 'ID de l’élève',
  })
  @IsString()
  @IsNotEmpty()
  studentId: string;





  @ApiPropertyOptional({
    example: 'cmrgc3beq0001ucscxyrbir3a',
    description: 'ID de la facture liée au paiement',
  })
  @IsOptional()
  @IsString()
  invoiceId?: string;


}