import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import {
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { PaymentsService } from './payments.service';

import { CreatePaymentDto } from './dto/create-payment.dto';

import { UpdatePaymentDto } from './dto/update-payment.dto';



@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {


  constructor(
    private readonly paymentsService: PaymentsService,
  ) {}



  // =========================
  // CREATE PAYMENT
  // POST /payments
  // =========================

  @Post()
  @ApiOperation({
    summary: 'Créer un paiement',
  })
  create(
    @Body() createPaymentDto: CreatePaymentDto,
  ){

    return this.paymentsService.create(
      createPaymentDto,
    );

  }




  // =========================
  // GET ALL PAYMENTS
  // GET /payments
  // =========================

  @Get()
  @ApiOperation({
    summary: 'Liste des paiements',
  })
  findAll(){

    return this.paymentsService.findAll();

  }




  // =========================
  // GET ONE PAYMENT
  // GET /payments/:id
  // =========================

  @Get(':id')
  @ApiOperation({
    summary: 'Afficher un paiement',
  })
  findOne(
    @Param('id') id:string,
  ){

    return this.paymentsService.findOne(id);

  }




  // =========================
  // UPDATE PAYMENT
  // PATCH /payments/:id
  // =========================

  @Patch(':id')
  @ApiOperation({
    summary: 'Modifier un paiement',
  })
  update(

    @Param('id') id:string,

    @Body() updatePaymentDto:UpdatePaymentDto,

  ){

    return this.paymentsService.update(
      id,
      updatePaymentDto,
    );

  }





  // =========================
  // DELETE PAYMENT
  // DELETE /payments/:id
  // =========================

  @Delete(':id')
  @ApiOperation({
    summary:'Supprimer un paiement',
  })
  remove(
    @Param('id') id:string,
  ){

    return this.paymentsService.remove(id);

  }


}