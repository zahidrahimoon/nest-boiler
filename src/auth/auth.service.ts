import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';

@Injectable()
export class AuthService {
    constructor(private userService: UserService) {}

    async signup(registerUserDto: RegisterUserDto) {
        console.log("RegisterDto", registerUserDto)
        return await this.userService.createUser(registerUserDto)
    }

    login() {
        return { message: 'Login Success' }
    }
}
