import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Auth0User, JwtPayload } from '../../common/types/auth.types';

/**
 * JWT strategy for Auth0 token validation
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly configService: ConfigService) {
    const domain = configService.get<string>('AUTH0_DOMAIN');
    const audience = configService.get<string>('AUTH0_AUDIENCE');

    if (!domain || !audience) {
      throw new Error('AUTH0_DOMAIN and AUTH0_AUDIENCE must be configured');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: (request, rawJwtToken, done) => {
        // For Auth0, we need to get the public key from the JWKS endpoint
        // This is a simplified implementation - in production, you should cache the keys
        const jwksUri = `https://${domain}/.well-known/jwks.json`;
        
        // For now, we'll use a placeholder - in a real implementation,
        // you would fetch and cache the JWKS keys
        done(null, 'placeholder-secret');
      },
      issuer: `https://${domain}/`,
      audience: audience,
      algorithms: ['RS256'],
    });
  }

  /**
   * Validate JWT payload and return user object
   */
  async validate(payload: JwtPayload): Promise<Auth0User> {
    if (!payload.sub) {
      throw new UnauthorizedException('Invalid token: missing subject');
    }

    // Transform JWT payload to Auth0User format
    const user: Auth0User = {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      iat: payload.iat,
      exp: payload.exp,
      aud: payload.aud,
      iss: payload.iss,
      azp: payload.azp,
      scope: payload.scope,
      permissions: payload.permissions,
      roles: payload.roles,
    };

    return user;
  }
}
