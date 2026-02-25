/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {

  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() body: RegisterDto) {

    const { email, password } = body;

    return this.authService.register(email, password);

  }

  @Post('login')
  async login(@Body() body: any) {

    const { email, password } = body;

    return this.authService.login(email, password);

  }

}