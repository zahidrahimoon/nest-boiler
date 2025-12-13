import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator';

@ApiTags('Authentication')
@Controller('auth')
export class AuthenticationController {
    constructor(private authenticationService: AuthenticationService) {}

    @Public()
    @Post('signup')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ 
        summary: 'Register a new user',
        description: 'Creates a new user account with the provided details and returns a JWT token'
    })
    @ApiBody({ type: RegisterDto })
    @ApiResponse({ 
        status: 201, 
        description: 'User successfully registered',
        type: AuthResponseDto
    })
    async signup(@Body() registerDto: RegisterDto): Promise<AuthResponseDto> {
        const token = await this.authenticationService.signup(registerDto)
        return token
    }

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ 
        summary: 'Login user',
        description: 'Authenticates a user with email and password, returns a JWT token on success'
    })
    @ApiBody({ type: LoginDto })
    @ApiResponse({ 
        status: 200, 
        description: 'User successfully authenticated',
        type: AuthResponseDto
    })
    async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
        const token = await this.authenticationService.login(loginDto)
        return token
    }
}
