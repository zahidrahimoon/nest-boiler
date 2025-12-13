import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/models/users/users.service';

@Injectable()
export class AuthenticationService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) {}

    async signup(registerDto: RegisterDto) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(registerDto.password, saltRounds);
        const newUserDto = { ...registerDto, password: hashedPassword };
        const user = await this.usersService.createUser(newUserDto);
        const token = await this.jwtService.signAsync({ sub: user.id });
        return { token };
    }

    async login(loginDto: LoginDto) {
        // Find user by email
        const user = await this.usersService.findByEmail(loginDto.email);
        
        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Compare password with hashed password
        const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
        
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Generate JWT token
        const token = await this.jwtService.signAsync({ sub: user.id });
        return { token };
    }
}
