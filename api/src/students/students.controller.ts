import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiOperation,
  ApiTags,
  ApiQuery,
} from '@nestjs/swagger';

import { StudentsService } from './students.service';

import { CreateStudentDto } from './dto/create-student.dto';

import { UpdateStudentDto } from './dto/update-student.dto';



@ApiTags('Students')

@Controller('students')

export class StudentsController {


  constructor(
    private readonly studentsService: StudentsService,
  ) {}




  // =========================
  // CREATE STUDENT
  // =========================

  @Post()

  @ApiOperation({
    summary: 'Créer un nouvel élève',
  })

  create(
    @Body() createStudentDto: CreateStudentDto,
  ) {

    return this.studentsService.create(
      createStudentDto,
    );

  }






  // =========================
  // FIND ALL STUDENTS
  // Pagination + Recherche
  // =========================

  @Get()

  @ApiOperation({
    summary: 'Liste des élèves avec pagination et recherche',
  })

  @ApiQuery({
    name: 'page',
    required: false,
    example: '1',
  })

  @ApiQuery({
    name: 'limit',
    required: false,
    example: '10',
  })

  @ApiQuery({
    name: 'search',
    required: false,
    example: 'Jean',
  })

  findAll(

    @Query('page') page = '1',

    @Query('limit') limit = '10',

    @Query('search') search = '',

  ) {

    return this.studentsService.findAll(

      Number(page),

      Number(limit),

      search,

    );

  }






  // =========================
  // FINANCIAL HISTORY
  // =========================

  @Get(':id/history')

  @ApiOperation({
    summary: 'Historique financier d’un élève',
  })

  getFinancialHistory(
    @Param('id') id: string,
  ) {

    return this.studentsService.getFinancialHistory(id);

  }






  // =========================
  // ASSIGN PARENT
  // =========================

  @Patch(':id/parent')

  @ApiOperation({
    summary: 'Associer un parent à un élève',
  })

  assignParent(

    @Param('id') id: string,

    @Body() body: {
      parentId: string;
    },

  ) {

    return this.studentsService.assignParent(

      id,

      body.parentId,

    );

  }






  // =========================
  // FIND ONE STUDENT
  // =========================

  @Get(':id')

  @ApiOperation({
    summary: 'Afficher un élève',
  })

  findOne(

    @Param('id') id: string,

  ) {

    return this.studentsService.findOne(id);

  }






  // =========================
  // UPDATE STUDENT
  // =========================

  @Patch(':id')

  @ApiOperation({
    summary: 'Modifier un élève',
  })

  update(

    @Param('id') id: string,

    @Body() updateStudentDto: UpdateStudentDto,

  ) {

    return this.studentsService.update(

      id,

      updateStudentDto,

    );

  }






  // =========================
  // DELETE STUDENT
  // =========================

  @Delete(':id')

  @ApiOperation({
    summary: 'Supprimer un élève',
  })

  remove(

    @Param('id') id: string,

  ) {

    return this.studentsService.remove(id);

  }



}