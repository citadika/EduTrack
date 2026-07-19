import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Res,
} from '@nestjs/common';

import {
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import type { Response } from 'express';

import { InvoicesService } from './invoices.service';

import { CreateInvoiceDto } from './dto/create-invoice.dto';

import { UpdateInvoiceDto } from './dto/update-invoice.dto';



@ApiTags('Invoices')
@Controller('invoices')
export class InvoicesController {


  constructor(
    private readonly invoicesService: InvoicesService,
  ) {}



  // ==========================
  // CREATE INVOICE
  // ==========================

  @Post()
  @ApiOperation({
    summary: 'Créer une facture',
  })
  create(
    @Body() data: CreateInvoiceDto,
  ) {

    return this.invoicesService.create(data);

  }





  // ==========================
  // FIND ALL
  // ==========================

  @Get()
  @ApiOperation({
    summary: 'Liste des factures',
  })
  findAll() {

    return this.invoicesService.findAll();

  }





  // ==========================
  // FIND ONE
  // ==========================

  @Get(':id')
  @ApiOperation({
    summary: 'Afficher une facture',
  })
  findOne(
    @Param('id') id: string,
  ) {

    return this.invoicesService.findOne(id);

  }





  // ==========================
  // DOWNLOAD PDF
  // ==========================

  @Get(':id/pdf')
  @ApiOperation({
    summary: 'Télécharger la facture PDF',
  })
  pdf(
    @Param('id') id: string,
    @Res() res: Response,
  ) {


    const filePath =
      this.invoicesService.getPdf(id);



    return res.download(
      filePath,
      `facture-${id}.pdf`,
    );

  }





  // ==========================
  // UPDATE INVOICE
  // ==========================

  @Patch(':id')
  @ApiOperation({
    summary: 'Modifier une facture',
  })
  update(
    @Param('id') id: string,
    @Body() data: UpdateInvoiceDto,
  ) {

    return this.invoicesService.update(
      id,
      data,
    );

  }





  // ==========================
  // DELETE INVOICE
  // ==========================

  @Delete(':id')
  @ApiOperation({
    summary: 'Supprimer une facture',
  })
  remove(
    @Param('id') id: string,
  ) {

    return this.invoicesService.remove(id);

  }


}