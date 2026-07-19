import { Injectable } from '@nestjs/common';

import PDFDocument from 'pdfkit';

import * as fs from 'fs';

import * as path from 'path';



@Injectable()
export class PdfService {


  async generateInvoice(invoice: any): Promise<string> {


    const outputDir =
      path.join(
        process.cwd(),
        'uploads',
        'invoices',
      );



    if (!fs.existsSync(outputDir)) {

      fs.mkdirSync(
        outputDir,
        {
          recursive: true,
        },
      );

    }



    const fileName =
      `invoice-${invoice.id}.pdf`;



    const filePath =
      path.join(
        outputDir,
        fileName,
      );



    const doc =
      new PDFDocument();



    const stream =
      fs.createWriteStream(
        filePath,
      );



    doc.pipe(stream);



    doc
      .fontSize(22)
      .text(
        'EDUTRACK',
        {
          align: 'center',
        },
      );



    doc.moveDown();



    doc
      .fontSize(16)
      .text(
        'FACTURE SCOLAIRE',
        {
          align: 'center',
        },
      );



    doc.moveDown(2);



    doc.fontSize(12);



    doc.text(
      `Élève : ${invoice.student.firstName} ${invoice.student.lastName}`,
    );


    doc.text(
      `Email : ${invoice.student.email ?? '-'}`,
    );


    doc.text(
      `Classe : ${invoice.student.class?.name ?? '-'}`,
    );



    doc.moveDown();



    doc.text(
      `Facture : ${invoice.title}`,
    );


    doc.text(
      `Montant : ${invoice.amount} USD`,
    );


    doc.text(
      `Payé : ${invoice.amountPaid} USD`,
    );


    doc.text(
      `Reste : ${invoice.balance} USD`,
    );


    doc.text(
      `Année scolaire : ${invoice.schoolYear}`,
    );



    doc.moveDown(3);



    doc.text(
      'Signature du comptable : __________________',
    );



    doc.end();



    return new Promise((resolve) => {

      stream.on(
        'finish',
        () => {

          resolve(filePath);

        },
      );

    });


  }


}