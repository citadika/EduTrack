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

import { ParentsService } from './parents.service';

import { CreateParentDto } from './dto/create-parent.dto';
import { UpdateParentDto } from './dto/update-parent.dto';
import { AssignStudentDto } from './dto/assign-student.dto';


@ApiTags('Parents')
@Controller('parents')
export class ParentsController {


  constructor(
    private readonly parentsService: ParentsService,
  ) {}



  // =========================
  // CREATE
  // =========================

  @Post()
  @ApiOperation({
    summary: 'Créer un parent',
  })
  create(
    @Body() createParentDto: CreateParentDto,
  ) {

    return this.parentsService.create(
      createParentDto,
    );

  }




  // =========================
  // FIND ALL
  // =========================

  @Get()
  @ApiOperation({
    summary: 'Liste des parents',
  })
  findAll() {

    return this.parentsService.findAll();

  }




  // =========================
  // FIND STUDENTS OF PARENT
  // =========================

  @Get(':id/students')
  @ApiOperation({
    summary: 'Liste des élèves d’un parent',
  })
  findStudents(
    @Param('id') id: string,
  ) {

    return this.parentsService.findStudents(id);

  }




  // =========================
  // FIND ONE
  // =========================

  @Get(':id')
  @ApiOperation({
    summary: 'Afficher un parent',
  })
  findOne(
    @Param('id') id: string,
  ) {

    return this.parentsService.findOne(id);

  }




  // =========================
  // ASSIGN STUDENT
  // =========================

  @Patch(':id/student')
  @ApiOperation({
    summary: 'Associer un élève à un parent',
  })
  assignStudent(

    @Param('id') id: string,

    @Body() assignStudentDto: AssignStudentDto,

  ) {

    return this.parentsService.assignStudent(
      id,
      assignStudentDto.studentId,
    );

  }




  // =========================
  // UPDATE
  // =========================

  @Patch(':id')
  @ApiOperation({
    summary: 'Modifier un parent',
  })
  update(

    @Param('id') id: string,

    @Body() updateParentDto: UpdateParentDto,

  ) {

    return this.parentsService.update(
      id,
      updateParentDto,
    );

  }




  // =========================
  // DELETE
  // =========================

  @Delete(':id')
  @ApiOperation({
    summary: 'Supprimer un parent',
  })
  remove(

    @Param('id') id: string,

  ) {

    return this.parentsService.remove(id);

  }


}