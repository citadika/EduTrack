import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { AttendancesService } from './attendances.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@ApiTags('Attendances')
@Controller('attendances')
export class AttendancesController {
  constructor(
    private readonly attendancesService: AttendancesService,
  ) {}


  @Post()
  create(
    @Body() createAttendanceDto: CreateAttendanceDto,
  ) {
    return this.attendancesService.create(createAttendanceDto);
  }


  @Get()
  findAll() {
    return this.attendancesService.findAll();
  }


  @Get('statistics')
  getStatistics() {
    return this.attendancesService.getStatistics();
  }


  @Get('student/:studentId/statistics')
  getStudentStatistics(
    @Param('studentId') studentId: string,
  ) {
    return this.attendancesService.getStudentStatistics(studentId);
  }


  @Get('student/:studentId')
  findByStudent(
    @Param('studentId') studentId: string,
  ) {
    return this.attendancesService.findByStudent(studentId);
  }


  @Get('date/:date')
  findByDate(
    @Param('date') date: string,
  ) {
    return this.attendancesService.findByDate(date);
  }


  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.attendancesService.findOne(id);
  }


  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAttendanceDto: UpdateAttendanceDto,
  ) {
    return this.attendancesService.update(
      id,
      updateAttendanceDto,
    );
  }


  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.attendancesService.remove(id);
  }
}