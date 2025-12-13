import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

export class ExceptionHelper {
  static badRequest(message: string) {
    throw new BadRequestException(message);
  }

  static unauthorized(message = 'Unauthorized access') {
    throw new UnauthorizedException(message);
  }

  static forbidden(message = 'Forbidden resource') {
    throw new ForbiddenException(message);
  }

  static notFound(resource: string) {
    throw new NotFoundException(`${resource} not found`);
  }

  static conflict(message: string) {
    throw new ConflictException(message);
  }
}
