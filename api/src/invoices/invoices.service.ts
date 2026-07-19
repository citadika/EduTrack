import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { PdfService } from '../pdf/pdf.service';

import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';


@Injectable()
export class InvoicesService {


  constructor(
    private prisma: PrismaService,
    private pdfService: PdfService,
  ) {}



  // ==========================
  // CREATE INVOICE
  // ==========================

  async create(data: CreateInvoiceDto) {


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



    const invoice =
      await this.prisma.invoice.create({

        data: {

          title: data.title,

          amount: data.amount,

          amountPaid: 0,

          balance: data.amount,

          dueDate: new Date(data.dueDate),

          schoolYear: data.schoolYear,

          studentId: data.studentId,

        },


        include: {

          student: {

            include: {

              class: true,

            },

          },

        },


      });



    const pdfPath =
      await this.pdfService.generateInvoice(
        invoice,
      );



    return {

      message: 'Facture créée avec succès',

      invoice,

      pdf: pdfPath,

    };


  }





  // ==========================
  // FIND ALL
  // ==========================

  async findAll() {


    return this.prisma.invoice.findMany({

      include: {

        student: {

          include: {

            class: true,

          },

        },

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


    const invoice =
      await this.prisma.invoice.findUnique({

        where: {

          id,

        },


        include: {

          student: {

            include: {

              class: true,

            },

          },

        },

      });



    if (!invoice) {

      throw new NotFoundException(
        'Facture introuvable',
      );

    }



    return invoice;


  }





  // ==========================
  // GENERATE PDF
  // ==========================

  async generatePdf(id: string) {


    const invoice =
      await this.findOne(id);



    return this.pdfService.generateInvoice(
      invoice,
    );


  }





  // ==========================
  // GET PDF FILE
  // ==========================

  getPdf(id: string) {


    return this.pdfService.getInvoicePdf(
      id,
    );


  }





  // ==========================
  // UPDATE INVOICE
  // ==========================

  async update(
    id: string,
    data: UpdateInvoiceDto,
  ) {


    await this.findOne(id);



    return this.prisma.invoice.update({

      where: {

        id,

      },


      data: {

        ...data,

        dueDate: data.dueDate
          ? new Date(data.dueDate)
          : undefined,

      },


      include: {

        student: true,

      },


    });


  }





  // ==========================
  // DELETE INVOICE
  // ==========================

  async remove(id: string) {


    await this.findOne(id);



    return this.prisma.invoice.delete({

      where: {

        id,

      },

    });


  }


}