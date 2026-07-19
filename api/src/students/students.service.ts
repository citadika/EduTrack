import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  // =========================
  // CREATE STUDENT
  // =========================

  async create(data: CreateStudentDto) {
    if (data.email) {
      const existingStudent = await this.prisma.student.findUnique({
        where: {
          email: data.email,
        },
      });

      if (existingStudent) {
        throw new ConflictException(
          'Cet email est déjà utilisé par un autre élève',
        );
      }
    }

    return this.prisma.student.create({
      data,
      include: {
        class: true,
        parent: true,
      },
    });
  }

  // =========================
  // FIND ALL
  // =========================

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ) {
    const skip = (page - 1) * limit;

    return this.prisma.student.findMany({
      skip,
      take: limit,

      where: search
        ? {
            OR: [
              {
                firstName: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {
                lastName: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {
                email: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
            ],
          }
        : undefined,

      include: {
        class: true,
        parent: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // =========================
  // FIND ONE
  // =========================

  async findOne(id: string) {
    const student = await this.prisma.student.findUnique({
      where: {
        id,
      },

      include: {
        class: true,
        parent: true,
      },
    });

    if (!student) {
      throw new NotFoundException('Élève introuvable');
    }

    return student;
  }

  // =========================
  // UPDATE
  // =========================

  async update(
    id: string,
    data: UpdateStudentDto,
  ) {
    return this.prisma.student.update({
      where: {
        id,
      },

      data,

      include: {
        class: true,
        parent: true,
      },
    });
  }

  // =========================
  // FINANCIAL HISTORY
  // =========================

  async getFinancialHistory(id: string) {
    const student = await this.prisma.student.findUnique({
      where: {
        id,
      },

      include: {
        class: true,

        parent: true,

        payments: {
          orderBy: {
            createdAt: 'desc',
          },

          include: {
            invoice: true,
          },
        },

        invoices: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!student) {
      throw new NotFoundException('Élève introuvable');
    }

    const totalPaid = student.payments.reduce(
      (sum, payment) => sum + payment.amount,
      0,
    );

    const remainingBalance = student.invoices.reduce(
      (sum, invoice) => sum + invoice.balance,
      0,
    );

    return {
      student: {
        id: student.id,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        phone: student.phone,
        class: student.class,
        parent: student.parent,
      },

      payments: student.payments,

      invoices: student.invoices,

      totalPaid,

      remainingBalance,
    };
  }

  // =========================
  // ASSIGN PARENT
  // =========================

  async assignParent(
    studentId: string,
    parentId: string,
  ) {
    const student = await this.prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      throw new NotFoundException('Élève introuvable');
    }

    const parent = await this.prisma.parent.findUnique({
      where: {
        id: parentId,
      },
    });

    if (!parent) {
      throw new NotFoundException('Parent introuvable');
    }

    return this.prisma.student.update({
      where: {
        id: studentId,
      },

      data: {
        parentId,
      },

      include: {
        class: true,
        parent: true,
      },
    });
  }

  // =========================
  // DELETE
  // =========================

  async remove(id: string) {
    return this.prisma.student.delete({
      where: {
        id,
      },
    });
  }
}