import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { Auth0ConfigService } from '../common/config/auth0.config';
import { Auth0Guard } from '../common/guards/auth0.guard';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';

/**
 * Authentication module that provides Auth0 integration
 */
@Module({
  imports: [
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async () => ({
        secret: 'placeholder-secret', // In production, use JWKS
        signOptions: {
          expiresIn: '1h',
        },
      }),
      inject: [Auth0ConfigService],
    }),
  ],
  providers: [Auth0ConfigService, AuthService, JwtStrategy, Auth0Guard],
  exports: [
    Auth0ConfigService,
    AuthService,
    Auth0Guard,
    PassportModule,
    JwtModule,
  ],
})
export class AuthModule {}
