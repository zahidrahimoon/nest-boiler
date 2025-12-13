import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/loginUser.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class AuthService {
    constructor(private userService: UserService,
        private jwtService: JwtService
    ) {}

    async signup(registerUserDto: RegisterUserDto) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(registerUserDto.password, saltRounds);
        const newUserDto = { ...registerUserDto, password: hashedPassword };
        console.log("RegisterDto", newUserDto);
        const user = await this.userService.createUser(newUserDto);
        const token = await this.jwtService.signAsync({ sub: user.id });
        return { token };
    }

    async login(loginUserDto: LoginUserDto) {
        // Find user by email
        const user = await this.userService.findByEmail(loginUserDto.email);
        
        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Compare password with hashed password
        const isPasswordValid = await bcrypt.compare(loginUserDto.password, user.password);
        
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Generate JWT token
        const token = await this.jwtService.signAsync({ sub: user.id });
        return { token };
    }
}
