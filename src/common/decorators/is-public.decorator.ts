import { SetMetadata } from '@nestjs/common';
import { IS_PUBLIC_KEY } from '../types/auth.types';

/**
 * Decorator to mark routes as publicly accessible without authentication
 * @example
 * ```typescript
 * @IsPublic()
 * @Get('health')
 * getHealth() {
 *   return { status: 'ok' };
 * }
 * ```
 */
export const IsPublic = () => SetMetadata(IS_PUBLIC_KEY, true);
