import { Controller, Get, Put, Delete, Body, Param, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiBody } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserProfileDto } from './dto/user-profile.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserSerializer } from './serializers/user.serializer';
import { UsersService } from './users.service';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Get('profile')
    @ApiOperation({
        summary: 'Get authenticated user profile',
        description: 'Returns the currently authenticated user\'s profile information'
    })
    @ApiResponse({
        status: 200,
        description: 'User profile retrieved successfully',
        type: UserProfileDto
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing token'
    })
    async getProfile(@CurrentUser() user: any): Promise<UserProfileDto> {
        const userProfile = await this.usersService.findById(user.sub);
        return UserSerializer.serialize(userProfile);
    }

    @Get()
    @ApiOperation({
        summary: 'Get all users',
        description: 'Returns a list of all users in the system'
    })
    @ApiResponse({
        status: 200,
        description: 'Users retrieved successfully',
        type: [UserProfileDto]
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing token'
    })
    async getAllUsers(): Promise<UserProfileDto[]> {
        const users = await this.usersService.findAll();
        return UserSerializer.serializeMany(users);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Get user by ID',
        description: 'Returns a specific user by their ID'
    })
    @ApiParam({
        name: 'id',
        description: 'User ID',
        type: Number,
        example: 1
    })
    @ApiResponse({
        status: 200,
        description: 'User retrieved successfully',
        type: UserProfileDto
    })
    @ApiResponse({
        status: 404,
        description: 'User not found'
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing token'
    })
    async getUserById(@Param('id', ParseIntPipe) id: number): Promise<UserProfileDto> {
        const user = await this.usersService.findById(id);
        return UserSerializer.serialize(user);
    }

    @Put(':id')
    @ApiOperation({
        summary: 'Update user',
        description: 'Updates user information by ID'
    })
    @ApiParam({
        name: 'id',
        description: 'User ID',
        type: Number,
        example: 1
    })
    @ApiBody({
        type: UpdateUserDto,
        description: 'User update data'
    })
    @ApiResponse({
        status: 200,
        description: 'User updated successfully',
        type: UserProfileDto
    })
    @ApiResponse({
        status: 404,
        description: 'User not found'
    })
    @ApiResponse({
        status: 409,
        description: 'Email already in use'
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing token'
    })
    async updateUser(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateUserDto: UpdateUserDto
    ): Promise<UserProfileDto> {
        const updatedUser = await this.usersService.updateUser(id, updateUserDto);
        return UserSerializer.serialize(updatedUser);
    }

    @Delete(':id')
    @ApiOperation({
        summary: 'Delete user',
        description: 'Deletes a user by ID'
    })
    @ApiParam({
        name: 'id',
        description: 'User ID',
        type: Number,
        example: 1
    })
    @ApiResponse({
        status: 200,
        description: 'User deleted successfully',
        schema: {
            type: 'object',
            properties: {
                message: {
                    type: 'string',
                    example: 'User deleted successfully'
                }
            }
        }
    })
    @ApiResponse({
        status: 404,
        description: 'User not found'
    })
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing token'
    })
    async deleteUser(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
        await this.usersService.deleteUser(id);
        return { message: 'User deleted successfully' };
    }
}
