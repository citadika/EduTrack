import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class AuthService {

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}


  // =========================
  // REGISTER
  // =========================
  async register(data: any) {

    // Vérifier si l'email existe déjà
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });


    if (existingUser) {
      throw new UnauthorizedException(
        'Email already exists',
      );
    }


    // Hachage du mot de passe
    const hashedPassword = await bcrypt.hash(
      data.password,
      10,
    );


    // Création utilisateur
    // Tous les nouveaux comptes sont ELEVE par défaut
    const user = await this.prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: hashedPassword,
        role: Role.ELEVE,
      },
    });


    return {
      message: 'User created successfully',

      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    };
  }



  // =========================
  // VALIDATE USER
  // =========================
  async validateUser(
    email: string,
    password: string,
  ) {

    const user = await this.prisma.user.findUnique({
      where: {
        email,
      },
    });


    if (!user) {
      return null;
    }


    const passwordValid = await bcrypt.compare(
      password,
      user.password,
    );


    if (!passwordValid) {
      return null;
    }


    return user;
  }



  // =========================
  // LOGIN
  // =========================
  async login(
    dto: {
      email: string;
      password: string;
    },
  ) {


    const user = await this.validateUser(
      dto.email,
      dto.password,
    );


    if (!user) {
      throw new UnauthorizedException(
        'Invalid credentials',
      );
    }


    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };


    const access_token =
      await this.jwtService.signAsync(payload);



    return {

      message: 'Login successful',

      access_token,

      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
    };
  }

}