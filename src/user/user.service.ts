import { Injectable, Inject } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RegisterUserDto } from '../auth/dto/registerUser.dto';

@Injectable()
export class UserService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: Repository<User>,
    ) {}

    async createUser(registerUserDto: RegisterUserDto) {
        const newUser = this.userRepository.create(registerUserDto);
        await this.userRepository.save(newUser);
        return { message: 'User created successfully' };
    }
}
