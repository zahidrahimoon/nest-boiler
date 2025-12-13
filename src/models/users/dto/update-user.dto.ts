import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, MaxLength, IsNotEmpty, IsOptional } from 'class-validator';

export class UpdateUserDto {
    @ApiProperty({
        description: 'User first name',
        example: 'John',
        required: false
    })
    @IsOptional()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    fname?: string;

    @ApiProperty({
        description: 'User last name',
        example: 'Doe',
        required: false
    })
    @IsOptional()
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    lname?: string;

    @ApiProperty({
        description: 'User email address',
        example: 'john.doe@example.com',
        required: false
    })
    @IsOptional()
    @IsEmail()
    email?: string;
}
