import { IsEmail, IsString, MinLength, MaxLength, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserDto {
    @ApiProperty({
        description: 'User first name',
        example: 'John',
        type: String,
        minLength: 2,
        maxLength: 50
    })
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    fname: string;

    @ApiProperty({
        description: 'User last name',
        example: 'Doe',
        type: String,
        minLength: 2,
        maxLength: 50
    })
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    lname: string;

    @ApiProperty({
        description: 'User email address',
        example: 'john.doe@example.com',
        type: String
    })
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @ApiProperty({
        description: 'User password',
        example: 'Pass123',
        type: String,
        minLength: 4,
        maxLength: 8
    })
    @IsNotEmpty()
    @IsString()
    @MinLength(4)
    @MaxLength(8)
    password: string;
}