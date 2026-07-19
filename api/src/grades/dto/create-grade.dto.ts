import { IsNumber, IsString } from 'class-validator';

export class CreateGradeDto {

  @IsNumber()
  value: number;


  @IsString()
  title: string;


  @IsString()
  examType: string;


  @IsString()
  studentId: string;

}