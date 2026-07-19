import { Prisma } from '@prisma/client';
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Injectable()
export class AttendancesService {
  constructor(private prisma: PrismaService) {}

  async create(createAttendanceDto: CreateAttendanceDto) {
    const student = await this.prisma.student.findUnique({
      where: {
        id: createAttendanceDto.studentId,
      },
    });

    if (!student) {
      throw new NotFoundException('Élève introuvable');
    }

    try {
      return await this.prisma.attendance.create({
        data: {
          studentId: createAttendanceDto.studentId,
          date: new Date(createAttendanceDto.date),
          status: createAttendanceDto.status,
        },
        include: {
          student: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'La présence de cet élève existe déjà pour cette date',
        );
      }

      throw error;
    }
  }


  async findAll() {
    return this.prisma.attendance.findMany({
      include: {
        student: true,
      },
      orderBy: {
        date: 'desc',
      },
    });
  }


  async findOne(id: string) {
    const attendance = await this.prisma.attendance.findUnique({
      where: {
        id,
      },
      include: {
        student: true,
      },
    });

    if (!attendance) {
      throw new NotFoundException('Présence introuvable');
    }

    return attendance;
  }


  async update(id: string, updateAttendanceDto: UpdateAttendanceDto) {
    await this.findOne(id);

    return this.prisma.attendance.update({
      where: {
        id,
      },
      data: {
        ...(updateAttendanceDto.studentId && {
          studentId: updateAttendanceDto.studentId,
        }),

        ...(updateAttendanceDto.date && {
          date: new Date(updateAttendanceDto.date),
        }),

        ...(updateAttendanceDto.status && {
          status: updateAttendanceDto.status,
        }),
      },
      include: {
        student: true,
      },
    });
  }


  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.attendance.delete({
      where: {
        id,
      },
    });
  }


  async findByStudent(studentId: string) {
    return this.prisma.attendance.findMany({
      where: {
        studentId,
      },
      include: {
        student: true,
      },
      orderBy: {
        date: 'desc',
      },
    });
  }


  async getStatistics() {
    const total = await this.prisma.attendance.count();

    const present = await this.prisma.attendance.count({
      where: {
        status: 'PRESENT',
      },
    });

    const absent = await this.prisma.attendance.count({
      where: {
        status: 'ABSENT',
      },
    });

    const late = await this.prisma.attendance.count({
      where: {
        status: 'LATE',
      },
    });

    const excused = await this.prisma.attendance.count({
      where: {
        status: 'EXCUSED',
      },
    });

    return {
      total,
      present,
      absent,
      late,
      excused,
    };
  }


  async findByDate(date: string) {
    const startDate = new Date(date);

    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    return this.prisma.attendance.findMany({
      where: {
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        student: true,
      },
      orderBy: {
        date: 'asc',
      },
    });
  }


  async getStudentStatistics(studentId: string) {
    const student = await this.prisma.student.findUnique({
      where: {
        id: studentId,
      },
    });

    if (!student) {
      throw new NotFoundException('Élève introuvable');
    }


    const totalDays = await this.prisma.attendance.count({
      where: {
        studentId,
      },
    });


    const present = await this.prisma.attendance.count({
      where: {
        studentId,
        status: 'PRESENT',
      },
    });


    const absent = await this.prisma.attendance.count({
      where: {
        studentId,
        status: 'ABSENT',
      },
    });


    const late = await this.prisma.attendance.count({
      where: {
        studentId,
        status: 'LATE',
      },
    });


    const excused = await this.prisma.attendance.count({
      where: {
        studentId,
        status: 'EXCUSED',
      },
    });


    const attendanceRate =
      totalDays > 0
        ? ((present / totalDays) * 100).toFixed(2) + '%'
        : '0%';


    return {
      student: `${student.firstName} ${student.lastName}`,
      totalDays,
      present,
      absent,
      late,
      excused,
      attendanceRate,
    };
  }
}