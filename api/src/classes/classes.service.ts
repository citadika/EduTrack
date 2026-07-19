import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';


import { PrismaService } from '../prisma/prisma.service';


import { CreateClassDto } from './dto/create-class.dto';



@Injectable()
export class ClassesService {


  constructor(
    private prisma: PrismaService,
  ) {}





  // =========================
  // CREATE CLASS
  // =========================

  async create(
    createClassDto: CreateClassDto,
  ) {


    return this.prisma.class.create({

      data: createClassDto,

    });


  }





  // =========================
  // FIND ALL CLASSES
  // =========================

  async findAll() {


    return this.prisma.class.findMany({

      include: {

        students: true,

      },


      orderBy: {

        createdAt: 'desc',

      },

    });


  }






  // =========================
  // FIND ONE CLASS
  // =========================

  async findOne(
    id: string,
  ) {


    const classe =
      await this.prisma.class.findUnique({

        where: {

          id,

        },


        include: {

          students: true,

        },

      });





    if (!classe) {


      throw new NotFoundException(
        'Classe introuvable',
      );


    }




    return classe;


  }







  // =========================
  // DELETE CLASS
  // =========================

  async remove(
    id: string,
  ) {


    return this.prisma.class.delete({

      where: {

        id,

      },

    });


  }



}