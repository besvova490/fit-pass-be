import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Auth0Config } from '../types/auth.types';

/**
 * Auth0 configuration service for centralized configuration management
 */
@Injectable()
export class Auth0ConfigService {
  constructor(private readonly configService: ConfigService) {}

  /**
   * Get Auth0 configuration with environment validation
   */
  getAuth0Config(): Auth0Config {
    const domain = this.configService.get<string>('AUTH0_DOMAIN');
    const audience = this.configService.get<string>('AUTH0_AUDIENCE');
    const clientId = this.configService.get<string>('AUTH0_CLIENT_ID');
    const clientSecret = this.configService.get<string>('AUTH0_CLIENT_SECRET');

    if (!domain) {
      throw new Error('AUTH0_DOMAIN environment variable is required');
    }
    if (!audience) {
      throw new Error('AUTH0_AUDIENCE environment variable is required');
    }
    if (!clientId) {
      throw new Error('AUTH0_CLIENT_ID environment variable is required');
    }
    if (!clientSecret) {
      throw new Error('AUTH0_CLIENT_SECRET environment variable is required');
    }

    return {
      domain,
      audience,
      clientId,
      clientSecret,
    };
  }

  /**
   * Get Auth0 domain
   */
  getDomain(): string {
    return this.getAuth0Config().domain;
  }

  /**
   * Get Auth0 audience
   */
  getAudience(): string {
    return this.getAuth0Config().audience;
  }

  /**
   * Get Auth0 client ID
   */
  getClientId(): string {
    return this.getAuth0Config().clientId;
  }

  /**
   * Get Auth0 client secret
   */
  getClientSecret(): string {
    return this.getAuth0Config().clientSecret;
  }

  /**
   * Get JWT verification options
   */
  getJwtOptions() {
    const config = this.getAuth0Config();
    return {
      audience: config.audience,
      issuer: `https://${config.domain}/`,
      algorithms: ['RS256'],
    };
  }
}
