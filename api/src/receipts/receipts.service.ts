import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Response } from 'express';
import PDFDocument from 'pdfkit';

@Injectable()
export class ReceiptsService {
  constructor(private prisma: PrismaService) {}

  async getReceipt(paymentId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        student: { include: { class: true } },
        invoice: true,
      },
    });

    if (!payment) {
      throw new NotFoundException('Paiement introuvable');
    }

    return {
      receiptNumber: `REC-${new Date().getFullYear()}-${payment.id.slice(-6).toUpperCase()}`,
      payment,
    };
  }

  async downloadReceipt(paymentId: string, res: Response) {
    const data = await this.getReceipt(paymentId);

    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `inline; filename=receipt-${paymentId}.pdf`,
    );

    doc.pipe(res);

    doc.fontSize(20).text('REÇU DE PAIEMENT', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12);
    doc.text(`Reçu N° : ${data.receiptNumber}`);
    doc.text(`Élève : ${data.payment.student.firstName} ${data.payment.student.lastName}`);
    doc.text(`Classe : ${data.payment.student.class?.name ?? 'Non affectée'}`);
    doc.text(`Montant payé : ${data.payment.amount}`);
    doc.text(`Méthode : ${data.payment.method}`);
    doc.text(`Date : ${data.payment.createdAt.toLocaleString()}`);

    if (data.payment.invoice) {
      doc.moveDown();
      doc.text(`Facture : ${data.payment.invoice.title}`);
      doc.text(`Montant facture : ${data.payment.invoice.amount}`);
      doc.text(`Déjà payé : ${data.payment.invoice.amountPaid}`);
      doc.text(`Reste : ${data.payment.invoice.balance}`);
      doc.text(`Statut : ${data.payment.invoice.status}`);
    }

    doc.moveDown();
    doc.text("Merci pour votre confiance.", { align: 'center' });

    doc.end();
  }
}
