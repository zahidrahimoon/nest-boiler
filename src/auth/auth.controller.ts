import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/loginUser.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { Public } from './decorators/public.decorator';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Public()
    @Post('signup')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ 
        summary: 'Register a new user',
        description: 'Creates a new user account with the provided details and returns a JWT token'
    })
    @ApiBody({ type: RegisterUserDto })
    @ApiResponse({ 
        status: 201, 
        description: 'User successfully registered',
        type: AuthResponseDto
    })
    async signup(@Body() registerUserDto: RegisterUserDto): Promise<AuthResponseDto> {
        const token = await this.authService.signup(registerUserDto)
        return token
    }

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ 
        summary: 'Login user',
        description: 'Authenticates a user with email and password, returns a JWT token on success'
    })
    @ApiBody({ type: LoginUserDto })
    @ApiResponse({ 
        status: 200, 
        description: 'User successfully authenticated',
        type: AuthResponseDto
    })
    async login(@Body() loginUserDto: LoginUserDto): Promise<AuthResponseDto> {
        const token = await this.authService.login(loginUserDto)
        return token
    }
}
