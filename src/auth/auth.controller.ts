import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authSerive: AuthService) {}

  @Post('register')
  register(@Body() body: RegisterDto) {
    return this.authSerive.register(body);
  }

  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authSerive.login(body);
  }
}
