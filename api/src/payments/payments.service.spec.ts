import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';


@Injectable()
export class PaymentsService {


  constructor(
    private prisma: PrismaService,
  ) {}



  // =========================
  // CREATE PAYMENT
  // =========================

  async create(
    createPaymentDto: CreatePaymentDto,
  ) {


    const student =
      await this.prisma.student.findUnique({
        where:{
          id:createPaymentDto.studentId,
        },
      });



    if(!student){

      throw new NotFoundException(
        'Élève introuvable',
      );

    }



    return this.prisma.payment.create({

      data:createPaymentDto,

      include:{
        student:true,
      },

    });

  }




  // =========================
  // FIND ALL
  // =========================

  async findAll(){


    return this.prisma.payment.findMany({

      include:{
        student:true,
      },


      orderBy:{
        createdAt:'desc',
      },

    });


  }





  // =========================
  // FIND ONE
  // =========================

  async findOne(id:string){


    const payment =
      await this.prisma.payment.findUnique({

        where:{
          id,
        },

        include:{
          student:true,
        },

      });



    if(!payment){

      throw new NotFoundException(
        'Paiement introuvable',
      );

    }


    return payment;

  }





  // =========================
  // UPDATE
  // =========================

  async update(
    id:string,
    updatePaymentDto:UpdatePaymentDto,
  ){


    await this.findOne(id);



    return this.prisma.payment.update({

      where:{
        id,
      },


      data:updatePaymentDto,

    });


  }





  // =========================
  // DELETE
  // =========================

  async remove(id:string){


    await this.findOne(id);



    return this.prisma.payment.delete({

      where:{
        id,
      },

    });


  }


}