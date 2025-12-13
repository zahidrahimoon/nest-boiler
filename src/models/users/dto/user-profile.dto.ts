import { ApiProperty } from '@nestjs/swagger';

export class UserProfileDto {
    @ApiProperty({
        description: 'User ID',
        example: 1
    })
    id: number;

    @ApiProperty({
        description: 'User first name',
        example: 'John'
    })
    fname: string;

    @ApiProperty({
        description: 'User last name',
        example: 'Doe'
    })
    lname: string;

    @ApiProperty({
        description: 'User email address',
        example: 'john.doe@example.com'
    })
    email: string;

    @ApiProperty({
        description: 'User role',
        example: 'user'
    })
    role: string;

    @ApiProperty({
        description: 'Account creation date',
        example: '2024-01-01T00:00:00.000Z'
    })
    createdAt: Date;

    @ApiProperty({
        description: 'Last update date',
        example: '2024-01-01T00:00:00.000Z'
    })
    updatedAt: Date;
}
