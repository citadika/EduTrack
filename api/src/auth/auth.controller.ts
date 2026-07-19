// ===============================
// IMPORTS NESTJS
// ===============================
import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';


// ===============================
// CONTROLLER AUTHENTIFICATION
// Route principale : /auth
// ===============================
@ApiTags('Auth')
@Controller('auth')
export class AuthController {


  // Injection du service AuthService
  constructor(
    private authService: AuthService
  ) {}


  // ===============================
  // INSCRIPTION UTILISATEUR
  // POST /auth/register
  // ===============================
  @Post('register')
  register(@Body() body: any) {

    // Envoie les données au service
    return this.authService.register(body);
  }



  // ===============================
  // CONNEXION UTILISATEUR
  // POST /auth/login
  // ===============================
  @Post('login')
  login(@Body() body: LoginDto) {

    // Vérification des identifiants
    return this.authService.login(body);
  }

}