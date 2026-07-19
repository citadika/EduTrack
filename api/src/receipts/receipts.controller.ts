import { Controller, Get, Param, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { ReceiptsService } from './receipts.service';

@ApiTags('Receipts')
@Controller('receipts')
export class ReceiptsController {
  constructor(
    private readonly receiptsService: ReceiptsService,
  ) {}

  @Get(':paymentId')
  getReceipt(
    @Param('paymentId') paymentId: string,
  ) {
    return this.receiptsService.getReceipt(paymentId);
  }

  @Get(':paymentId/pdf')
  downloadReceipt(
    @Param('paymentId') paymentId: string,
    @Res() res: Response,
  ) {
    return this.receiptsService.downloadReceipt(
      paymentId,
      res,
    );
  }
}