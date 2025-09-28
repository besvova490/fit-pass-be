import { Injectable } from '@nestjs/common';
import { Auth0User } from '../common/types/auth.types';

/**
 * Authentication service for user management and Auth0 integration
 */
@Injectable()
export class AuthService {
  /**
   * Get user profile information
   */
  async getUserProfile(user: Auth0User): Promise<Auth0User> {
    // In a real implementation, you might fetch additional user data
    // from your database or Auth0 Management API
    return user;
  }

  /**
   * Check if user has specific permission
   */
  hasPermission(user: Auth0User, permission: string): boolean {
    return user.permissions?.includes(permission) ?? false;
  }

  /**
   * Check if user has specific role
   */
  hasRole(user: Auth0User, role: string): boolean {
    return user.roles?.includes(role) ?? false;
  }

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole(user: Auth0User, roles: string[]): boolean {
    return roles.some((role) => this.hasRole(user, role));
  }

  /**
   * Check if user has all of the specified permissions
   */
  hasAllPermissions(user: Auth0User, permissions: string[]): boolean {
    return permissions.every((permission) =>
      this.hasPermission(user, permission),
    );
  }

  /**
   * Get user's email
   */
  getUserEmail(user: Auth0User): string | undefined {
    return user.email;
  }

  /**
   * Get user's unique identifier
   */
  getUserId(user: Auth0User): string {
    return user.sub;
  }

  /**
   * Check if user's email is verified
   */
  isEmailVerified(user: Auth0User): boolean {
    return user.email_verified ?? false;
  }
}
