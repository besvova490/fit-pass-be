import { Controller, Get } from '@nestjs/common';
import { IsPublic } from '../common/decorators/is-public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Auth0User } from '../common/types/auth.types';

/**
 * Test controller to demonstrate authentication functionality
 */
@Controller('test')
export class TestController {
  /**
   * Public endpoint - accessible without authentication
   */
  @IsPublic()
  @Get('public')
  getPublicData() {
    return {
      message: 'This is a public endpoint',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Protected endpoint - requires authentication
   */
  @Get('protected')
  getProtectedData(@CurrentUser() user: Auth0User) {
    return {
      message: 'This is a protected endpoint',
      user: {
        id: user.sub,
        email: user.email,
        name: user.name,
      },
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Health check endpoint - public
   */
  @IsPublic()
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'fit-pass-be',
      timestamp: new Date().toISOString(),
    };
  }
}
