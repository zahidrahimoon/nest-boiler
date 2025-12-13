import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UserService } from './user.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UserProfileDto } from './dto/user-profile.dto';

@ApiTags('User')
@ApiBearerAuth()
@Controller('user')
export class UserController {
    constructor(private userService: UserService) {}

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
    @ApiResponse({
        status: 401,
        description: 'Unauthorized - Invalid or missing token'
    })
    async getProfile(@CurrentUser() user: any): Promise<UserProfileDto> {
        const userProfile = await this.userService.findById(user.sub);
        // Remove password from response
        const { password, ...profileData } = userProfile;
        return profileData;
    }
}
