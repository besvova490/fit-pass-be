/**
 * Authentication types and interfaces for Auth0 integration
 */

export interface Auth0User {
  sub: string;
  email?: string;
  email_verified?: boolean;
  name?: string;
  nickname?: string;
  picture?: string;
  given_name?: string;
  family_name?: string;
  locale?: string;
  updated_at?: string;
  iss?: string;
  aud?: string | string[];
  iat?: number;
  exp?: number;
  azp?: string;
  scope?: string;
  permissions?: string[];
  roles?: string[];
}

export interface Auth0Config {
  domain: string;
  audience: string;
  clientId: string;
  clientSecret: string;
}

export interface JwtPayload {
  sub: string;
  email?: string;
  name?: string;
  iat?: number;
  exp?: number;
  aud?: string | string[];
  iss?: string;
  azp?: string;
  scope?: string;
  permissions?: string[];
  roles?: string[];
}

export interface AuthenticatedRequest extends Request {
  user: Auth0User;
}

export const IS_PUBLIC_KEY = 'isPublic';
export const AUTH0_CONFIG_KEY = 'auth0Config';
