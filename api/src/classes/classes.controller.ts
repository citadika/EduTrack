import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
} from '@nestjs/common';


import {
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';


import { ClassesService } from './classes.service';


import { CreateClassDto } from './dto/create-class.dto';



@ApiTags('Classes')

@Controller('classes')

export class ClassesController {



  constructor(
    private readonly classesService: ClassesService,
  ) {}






  // =========================
  // CREATE CLASS
  // =========================

  @Post()

  @ApiOperation({
    summary: 'Créer une classe',
  })

  create(
    @Body() createClassDto: CreateClassDto,
  ) {


    return this.classesService.create(
      createClassDto,
    );


  }






  // =========================
  // FIND ALL
  // =========================

  @Get()

  @ApiOperation({
    summary: 'Liste des classes',
  })

  findAll() {


    return this.classesService.findAll();


  }






  // =========================
  // FIND ONE
  // =========================

  @Get(':id')

  @ApiOperation({
    summary: 'Afficher une classe',
  })

  findOne(
    @Param('id') id: string,
  ) {


    return this.classesService.findOne(
      id,
    );


  }






  // =========================
  // DELETE
  // =========================

  @Delete(':id')

  @ApiOperation({
    summary: 'Supprimer une classe',
  })

  remove(
    @Param('id') id: string,
  ) {


    return this.classesService.remove(
      id,
    );


  }



}