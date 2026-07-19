import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateEnrollmentDto } from './dto/create-enrollment.dto';



@Injectable()
export class EnrollmentsService {


constructor(
  private prisma:PrismaService,
){}





// =========================
// CREATE ENROLLMENT
// =========================


async create(data:CreateEnrollmentDto){


 const student = await this.prisma.student.findUnique({

   where:{
     id:data.studentId
   }

 });



 if(!student){

   throw new NotFoundException(
    "Élève introuvable"
   );

 }





 const classe = await this.prisma.class.findUnique({

   where:{
    id:data.classId
   }

 });



 if(!classe){

   throw new NotFoundException(
    "Classe introuvable"
   );

 }





 return this.prisma.enrollment.create({

   data,


   include:{

    student:true,

    class:true,

   }


 });


}







// =========================
// FIND ALL
// =========================


async findAll(){


 return this.prisma.enrollment.findMany({

   include:{

    student:true,

    class:true,

   },


   orderBy:{

    createdAt:'desc'

   }

 });


}








// =========================
// FIND ONE
// =========================


async findOne(id:string){


 return this.prisma.enrollment.findUnique({

   where:{
    id
   },


   include:{

    student:true,

    class:true,

   }


 });


}








// =========================
// DELETE
// =========================


async remove(id:string){


 return this.prisma.enrollment.delete({

  where:{
    id
  }

 });


}



}