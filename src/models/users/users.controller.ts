import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserProfileDto } from './dto/user-profile.dto';
import { UserSerializer } from './serializers/user.serializer';
import { UsersService } from './users.service';

@ApiTags('User')
@ApiBearerAuth()
@Controller('user')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Get('profile')
    @ApiOperation({
        summary: 'Get user profile',
        description: 'Returns the authenticated user\'s profile information'
    })
    @ApiResponse({
        status: 200,
        description: 'User profile retrieved successfully',
        type: UserProfileDto
    })
    async getProfile(@CurrentUser() user: any): Promise<UserProfileDto> {
        const userProfile = await this.usersService.findById(user.sub);
        return UserSerializer.serialize(userProfile);
    }
}
