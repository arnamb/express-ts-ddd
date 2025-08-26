import jwt, { type SignOptions, type Secret } from 'jsonwebtoken';
import type { TokenService } from '../../domain/shared/security/TokenService';
import { env } from '../../config/env';

export class JwtTokenService implements TokenService {
  sign(payload: Record<string, unknown>, opts?: { expiresIn?: string | number }): string {
    const secret: Secret = env.jwt.secret;

    // Effective expiration (domain accepts string | number)
    const exp = opts?.expiresIn ?? env.jwt.expiresIn;

    // With exactOptionalPropertyTypes, don't include the property unless defined
    if (typeof exp === 'undefined') {
      return jwt.sign(payload, secret);
    }

    return jwt.sign(payload, secret, {
      expiresIn: exp as NonNullable<SignOptions['expiresIn']>,
    });
  }

  verify<T = unknown>(token: string): T {
    const secret: Secret = env.jwt.secret;
    return jwt.verify(token, secret) as T;
  }
}
