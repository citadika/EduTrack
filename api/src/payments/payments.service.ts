import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';

import {
  Invoice,
  InvoiceStatus,
} from '@prisma/client';



@Injectable()
export class PaymentsService {


  constructor(
    private prisma: PrismaService,
  ) {}



  // ==========================
  // CREATE PAYMENT
  // ==========================

  async create(data: CreatePaymentDto) {


  const student =
    await this.prisma.student.findUnique({

      where: {
        id: data.studentId,
      },

    });



  if (!student) {

    throw new NotFoundException(
      'Élève introuvable',
    );

  }



  return this.prisma.$transaction(async (tx) => {



    let invoice: Invoice | null = null;

// ==========================
// CREATION AUTOMATIQUE FACTURE
// SI AUCUNE FACTURE FOURNIE
// ==========================

if (!data.invoiceId) {

  invoice = await tx.invoice.create({

    data: {

      title: "Frais scolaires",

      amount: data.amount,

      amountPaid: data.amount,

      balance: 0,

      dueDate: new Date(),

      schoolYear: "2026-2027",

      status: InvoiceStatus.PAID,

      studentId: data.studentId,

    },

  });

}

    // ==========================
    // VERIFICATION FACTURE
    // ==========================


    if (data.invoiceId) {


      invoice =
        await tx.invoice.findUnique({

          where: {
            id: data.invoiceId,
          },

        });



      if (!invoice) {

        throw new NotFoundException(
          'Facture introuvable',
        );

      }



      if (
        invoice.studentId !== data.studentId
      ) {

        throw new BadRequestException(
          'Cette facture ne correspond pas à cet élève',
        );

      }



      if (
        invoice.status === InvoiceStatus.PAID
      ) {

        throw new BadRequestException(
          'Cette facture est déjà totalement payée',
        );

      }



      const nouveauMontant =
        invoice.amountPaid + data.amount;



      if (
        nouveauMontant > invoice.amount
      ) {

        throw new BadRequestException(
          'Le montant dépasse le reste à payer',
        );

      }


    }




    // ==========================
    // CREATION PAYMENT
    // ==========================


    const payment =
      await tx.payment.create({

        data: {

          amount: data.amount,

          method: data.method,

          description: data.description,

          studentId: data.studentId,

          invoiceId: invoice?.id ?? data.invoiceId,

        },

      });





    // ==========================
    // UPDATE FACTURE
    // ==========================


    if (invoice) {



      const nouveauMontantPaye =
        invoice.amountPaid + data.amount;



      let nouveauStatus:
        InvoiceStatus =
        InvoiceStatus.PARTIAL;



      if (
        nouveauMontantPaye === invoice.amount
      ) {

        nouveauStatus =
          InvoiceStatus.PAID;

      }




      await tx.invoice.update({

        where: {

          id: invoice.id,

        },


        data: {

          amountPaid:
            nouveauMontantPaye,


          balance:
            invoice.amount - nouveauMontantPaye,


          status:
            nouveauStatus,

        },

      });


    }





    return tx.payment.findUnique({

      where: {

        id: payment.id,

      },


      include: {

        student: {

          include: {

            class: true,

          },

        },


        invoice: true,

      },

    });



  });


}






  // ==========================
  // FIND ALL
  // ==========================


  async findAll() {


    return this.prisma.payment.findMany({

      include: {

        student: {

          include: {

            class: true,

          },

        },


        invoice: true,

      },


      orderBy: {

        createdAt: 'desc',

      },


    });


  }
    // ==========================
  // FIND ONE
  // ==========================


  async findOne(id: string) {


    const payment =
      await this.prisma.payment.findUnique({

        where: {

          id,

        },


        include: {

          student: {

            include: {

              class: true,

            },

          },


          invoice: true,

        },


      });




    if (!payment) {

      throw new NotFoundException(
        'Paiement introuvable',
      );

    }



    return payment;


  }







  // ==========================
  // UPDATE PAYMENT
  // ==========================


  async update(
    id: string,
    data: UpdatePaymentDto,
  ) {


    const payment =
      await this.findOne(id);



    return this.prisma.payment.update({

      where: {

        id,

      },


      data,


      include: {

        student: {

          include: {

            class: true,

          },

        },


        invoice: true,

      },


    });


  }








  // ==========================
  // DELETE PAYMENT
  // ==========================


  async remove(id: string) {


    await this.findOne(id);



    return this.prisma.payment.delete({

      where: {

        id,

      },

    });


  }


}
     