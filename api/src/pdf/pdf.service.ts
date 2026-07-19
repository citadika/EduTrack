import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class PdfService {


  // ===============================
  // GENERATE INVOICE PDF
  // ===============================

  async generateInvoice(invoice: any) {

    const PDFDocument = require('pdfkit');


    const folder =
      path.join(
        process.cwd(),
        'uploads',
        'invoices',
      );


    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, {
        recursive: true,
      });
    }


    const filePath =
      path.join(
        folder,
        `invoice-${invoice.id}.pdf`,
      );


    const doc = new PDFDocument();


    const stream =
      fs.createWriteStream(filePath);


    doc.pipe(stream);


    doc
      .fontSize(20)
      .text(
        'EduTrack',
        {
          align: 'center',
        },
      );


    doc.moveDown();


    doc
      .fontSize(14)
      .text(
        'FACTURE SCOLAIRE',
      );


    doc.moveDown();


    doc.text(
      `Elève : ${invoice.student.firstName} ${invoice.student.lastName}`,
    );


    doc.text(
      `Classe : ${invoice.student.class?.name ?? 'Non définie'}`,
    );


    doc.text(
      `Année scolaire : ${invoice.schoolYear}`,
    );


    doc.text(
      `Motif : ${invoice.title}`,
    );


    doc.text(
      `Montant : ${invoice.amount} USD`,
    );


    doc.text(
      `Solde : ${invoice.balance} USD`,
    );


    doc.text(
      `Date limite : ${invoice.dueDate}`,
    );


    doc.end();


    return new Promise((resolve) => {

      stream.on(
        'finish',
        () => resolve(filePath),
      );

    });

  }





  // ===============================
  // GET PDF FILE
  // ===============================


  getInvoicePdf(id: string) {


    const filePath =
      path.join(
        process.cwd(),
        'uploads',
        'invoices',
        `invoice-${id}.pdf`,
      );


    if (!fs.existsSync(filePath)) {

      throw new NotFoundException(
        'PDF introuvable',
      );

    }


    return filePath;

  }


}