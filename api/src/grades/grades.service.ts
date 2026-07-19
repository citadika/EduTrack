import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';


@Injectable()
export class GradesService {


  constructor(
    private prisma: PrismaService,
  ) {}



  // =========================
  // CREATE GRADE
  // =========================

  async create(
    createGradeDto: CreateGradeDto,
  ) {


    const student = await this.prisma.student.findUnique({

      where: {
        id: createGradeDto.studentId,
      },

    });



    if (!student) {

      throw new NotFoundException(
        'Élève introuvable',
      );

    }



    return this.prisma.grade.create({

      data: createGradeDto,

      include: {
        student: true,
      },

    });

  }




  // =========================
  // FIND ALL GRADES
  // =========================

  async findAll() {


    return this.prisma.grade.findMany({

      include: {
        student: true,
      },


      orderBy: {
        date: 'desc',
      },

    });

  }




  // =========================
  // FIND ONE GRADE
  // =========================

  async findOne(id: string) {


    const grade = await this.prisma.grade.findUnique({

      where: {
        id,
      },


      include: {
        student: true,
      },

    });



    if (!grade) {

      throw new NotFoundException(
        'Note introuvable',
      );

    }



    return grade;

  }




  // =========================
  // FIND GRADES BY STUDENT
  // =========================

  async findByStudent(
    studentId: string,
  ) {


    const student = await this.prisma.student.findUnique({

      where: {
        id: studentId,
      },

    });



    if (!student) {

      throw new NotFoundException(
        'Élève introuvable',
      );

    }



    return this.prisma.grade.findMany({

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




  // =========================
  // UPDATE GRADE
  // =========================

  async update(
    id: string,
    updateGradeDto: UpdateGradeDto,
  ) {


    await this.findOne(id);



    return this.prisma.grade.update({

      where: {
        id,
      },


      data: updateGradeDto,


      include: {
        student: true,
      },

    });

  }




  // =========================
  // DELETE GRADE
  // =========================

  async remove(
    id: string,
  ) {


    await this.findOne(id);



    return this.prisma.grade.delete({

      where: {
        id,
      },

    });

  }




  // =========================
  // CALCULATE STUDENT AVERAGE
  // =========================

  async getStudentAverage(
    studentId: string,
  ) {


    const student = await this.prisma.student.findUnique({

      where: {
        id: studentId,
      },

    });



    if (!student) {

      throw new NotFoundException(
        'Élève introuvable',
      );

    }



    const grades = await this.prisma.grade.findMany({

      where: {
        studentId,
      },

    });



    if (grades.length === 0) {

      return {

        student: `${student.firstName} ${student.lastName}`,

        totalGrades: 0,

        average: 0,

      };

    }



    const total = grades.reduce(

      (sum, grade) => sum + grade.value,

      0,

    );



    const average = total / grades.length;



    return {

      student: `${student.firstName} ${student.lastName}`,

      totalGrades: grades.length,

      average: Number(
        average.toFixed(2),
      ),

    };

  }


}