import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import {
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { GradesService } from './grades.service';

import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';


@ApiTags('Grades')
@Controller('grades')
export class GradesController {


  constructor(
    private readonly gradesService: GradesService,
  ) {}



  // =========================
  // CREATE GRADE
  // =========================

  @Post()
  @ApiOperation({
    summary: 'Créer une note',
  })
  create(
    @Body() createGradeDto: CreateGradeDto,
  ) {

    return this.gradesService.create(
      createGradeDto,
    );

  }




  // =========================
  // FIND ALL GRADES
  // =========================

  @Get()
  @ApiOperation({
    summary: 'Liste des notes',
  })
  findAll() {

    return this.gradesService.findAll();

  }




  // =========================
  // FIND GRADES BY STUDENT
  // =========================

  @Get('student/:studentId')
  @ApiOperation({
    summary: 'Liste des notes d’un élève',
  })
  findByStudent(
    @Param('studentId') studentId: string,
  ) {

    return this.gradesService.findByStudent(
      studentId,
    );

  }




  // =========================
  // STUDENT AVERAGE
  // =========================

  @Get('student/:studentId/average')
  @ApiOperation({
    summary: 'Calculer la moyenne d’un élève',
  })
  getStudentAverage(
    @Param('studentId') studentId: string,
  ) {

    return this.gradesService.getStudentAverage(
      studentId,
    );

  }




  // =========================
  // FIND ONE GRADE
  // =========================

  @Get(':id')
  @ApiOperation({
    summary: 'Afficher une note',
  })
  findOne(
    @Param('id') id: string,
  ) {

    return this.gradesService.findOne(id);

  }




  // =========================
  // UPDATE GRADE
  // =========================

  @Patch(':id')
  @ApiOperation({
    summary: 'Modifier une note',
  })
  update(
    @Param('id') id: string,

    @Body() updateGradeDto: UpdateGradeDto,
  ) {

    return this.gradesService.update(
      id,
      updateGradeDto,
    );

  }




  // =========================
  // DELETE GRADE
  // =========================

  @Delete(':id')
  @ApiOperation({
    summary: 'Supprimer une note',
  })
  remove(
    @Param('id') id: string,
  ) {

    return this.gradesService.remove(id);

  }


}