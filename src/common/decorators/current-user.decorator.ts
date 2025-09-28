import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Auth0User } from '../types/auth.types';

/**
 * Decorator to extract the current authenticated user from the request
 *
 * @example
 * ```typescript
 * @Get('profile')
 * getProfile(@CurrentUser() user: Auth0User) {
 *   return user;
 * }
 * ```
 */
export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): Auth0User => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
