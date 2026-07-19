import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';


@Injectable()
export class TeachersService {

  constructor(
    private prisma: PrismaService,
  ) {}


  async create(createTeacherDto: CreateTeacherDto) {

    const existingTeacher = await this.prisma.teacher.findUnique({
      where: {
        email: createTeacherDto.email,
      },
    });


    if (existingTeacher) {
      throw new ConflictException(
        'Un enseignant avec cet email existe déjà',
      );
    }


    return this.prisma.teacher.create({
      data: createTeacherDto,
    });
  }



  async findAll() {

    return this.prisma.teacher.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

  }



  async findOne(id: string) {

    const teacher = await this.prisma.teacher.findUnique({
      where: {
        id,
      },
    });


    if (!teacher) {
      throw new NotFoundException(
        'Enseignant introuvable',
      );
    }


    return teacher;
  }



  async update(
    id: string,
    updateTeacherDto: UpdateTeacherDto,
  ) {

    await this.findOne(id);


    return this.prisma.teacher.update({

      where: {
        id,
      },

      data: updateTeacherDto,

    });

  }



  async remove(id: string) {

    await this.findOne(id);


    return this.prisma.teacher.delete({
      where: {
        id,
      },
    });

  }

}