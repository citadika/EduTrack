import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { AttendanceStatus } from '@prisma/client';

export class CreateAttendanceDto {
  @ApiProperty({
    example: 'cmrjp7izj0005ucm80qxzg9mg',
    description: "ID de l'élève",
  })
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @ApiProperty({
    example: '2026-07-18',
    description: 'Date de présence',
  })
  @IsDateString()
  date: string;

  @ApiProperty({
    enum: AttendanceStatus,
    example: AttendanceStatus.PRESENT,
  })
  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;
}