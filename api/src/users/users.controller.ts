import {
  Controller,
  Get,
  Param,
  Patch,
  Delete,
  Body,
  UseGuards,
} from '@nestjs/common';

import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { UsersService } from './users.service';
import { Role } from '@prisma/client';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles/roles.decorator';
import { RolesGuard } from '../auth/roles/roles.guard';


@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {

  constructor(
    private readonly usersService: UsersService
  ) {}


  @Get()
  @Roles(Role.ADMIN)
  findAll() {
    return this.usersService.findAll();
  }


  @Get(':id')
  @Roles(Role.ADMIN)
  findOne(
    @Param('id') id: string
  ) {
    return this.usersService.findOne(id);
  }


  @Patch(':id')
  @Roles(Role.ADMIN)
  update(
    @Param('id') id: string,
    @Body() data: any
  ) {
    return this.usersService.update(id, data);
  }


  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(
    @Param('id') id: string
  ) {
    return this.usersService.remove(id);
  }
}