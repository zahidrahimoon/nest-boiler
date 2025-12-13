import { Injectable, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RegisterUserDto } from '../auth/dto/registerUser.dto';

@Injectable()
export class UserService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: Repository<User>,
    ) {}

    async createUser(registerUserDto: RegisterUserDto): Promise<User> {
        try {
            const existingUser = await this.userRepository.findOne({ where: { email: registerUserDto.email } });
            if (existingUser) {
                throw new ConflictException('User with this email already exists');
            }
            const newUser = this.userRepository.create(registerUserDto);
            await this.userRepository.save(newUser);
            return newUser;
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { email } });
    }

    async findById(id: number): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
}
