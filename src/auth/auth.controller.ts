import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/registerUser.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('signup')
    signup(@Body() registerUserDto: RegisterUserDto) {
        const result = this.authService.signup(registerUserDto)
        return result
    }

    @Post('login')
    login() {
        const result = this.authService.login()
        return result
    }
}
