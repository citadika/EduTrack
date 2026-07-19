import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateParentDto } from './dto/create-parent.dto';
import { UpdateParentDto } from './dto/update-parent.dto';


@Injectable()
export class ParentsService {

  constructor(
    private prisma: PrismaService,
  ) {}


  // =========================
  // CREATE
  // =========================

  async create(createParentDto: CreateParentDto) {

    const existingParent = await this.prisma.parent.findUnique({
      where: {
        email: createParentDto.email,
      },
    });


    if (existingParent) {
      throw new ConflictException(
        'Un parent avec cet email existe déjà',
      );
    }


    return this.prisma.parent.create({
      data: createParentDto,
      include: {
        students: true,
      },
    });

  }



  // =========================
  // FIND ALL
  // =========================

  async findAll() {

    return this.prisma.parent.findMany({

      include: {
        students: true,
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

    const parent = await this.prisma.parent.findUnique({

      where: {
        id,
      },

      include: {
        students: true,
      },

    });



    if (!parent) {

      throw new NotFoundException(
        'Parent introuvable',
      );

    }


    return parent;

  }



  // =========================
  // ASSIGN STUDENT
  // =========================

  async assignStudent(
    parentId: string,
    studentId: string,
  ) {


    const parent = await this.prisma.parent.findUnique({

      where: {
        id: parentId,
      },

    });



    if (!parent) {

      throw new NotFoundException(
        'Parent introuvable',
      );

    }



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



    return this.prisma.student.update({

      where: {
        id: studentId,
      },

      data: {
        parentId,
      },

      include: {
        parent: true,
        class: true,
      },

    });

  }




  // =========================
  // FIND STUDENTS OF PARENT
  // =========================

  async findStudents(parentId: string) {


    const parent = await this.prisma.parent.findUnique({

      where: {
        id: parentId,
      },

      include: {

        students: {

          include: {
            class: true,
          },

        },

      },

    });



    if (!parent) {

      throw new NotFoundException(
        'Parent introuvable',
      );

    }



    return {

      parent: {

        id: parent.id,

        name: `${parent.firstName} ${parent.lastName}`,

      },


      students: parent.students,

    };

  }




  // =========================
  // UPDATE
  // =========================

  async update(
    id: string,
    updateParentDto: UpdateParentDto,
  ) {


    await this.findOne(id);



    return this.prisma.parent.update({

      where: {
        id,
      },

      data: updateParentDto,

      include: {
        students: true,
      },

    });

  }




  // =========================
  // DELETE
  // =========================

  async remove(id: string) {


    await this.findOne(id);



    return this.prisma.parent.delete({

      where: {
        id,
      },

    });

  }

}