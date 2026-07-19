import {
 Controller,
 Get,
 Post,
 Delete,
 Param,
 Body,
} from '@nestjs/common';


import {
 ApiTags,
 ApiOperation,
} from '@nestjs/swagger';



import { EnrollmentsService } from './enrollments.service';

import { CreateEnrollmentDto } from './dto/create-enrollment.dto';




@ApiTags('Enrollments')
@Controller('enrollments')
export class EnrollmentsController {



constructor(
 private readonly enrollmentsService:EnrollmentsService
){}





@Post()

@ApiOperation({
 summary:'Créer une inscription'
})

create(
 @Body() data:CreateEnrollmentDto
){

 return this.enrollmentsService.create(data);

}







@Get()

@ApiOperation({
 summary:'Liste des inscriptions'
})

findAll(){

 return this.enrollmentsService.findAll();

}







@Get(':id')

@ApiOperation({
 summary:'Afficher une inscription'
})

findOne(
 @Param('id') id:string
){

 return this.enrollmentsService.findOne(id);

}







@Delete(':id')

@ApiOperation({
 summary:'Supprimer une inscription'
})

remove(
 @Param('id') id:string
){

 return this.enrollmentsService.remove(id);

}



}