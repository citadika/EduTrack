import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStatistics() {
    const [
      students,
      classes,
      payments,
      invoices,
      unpaidInvoices,
      totalRevenue,
    ] = await Promise.all([
      this.prisma.student.count(),

      this.prisma.class.count(),

      this.prisma.payment.count(),

      this.prisma.invoice.count(),

      this.prisma.invoice.count({
        where: {
          status: 'UNPAID',
        },
      }),

      this.prisma.payment.aggregate({
        _sum: {
          amount: true,
        },
      }),
    ]);

    return {
      students,
      classes,
      payments,
      invoices,
      unpaidInvoices,
      totalRevenue: totalRevenue._sum.amount ?? 0,
    };
  }
}