import { Inject, Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';

export const ACCESS_TOKEN_JWT = 'ACCESS_TOKEN_JWT';
export const REFRESH_TOKEN_JWT = 'REFRESH_TOKEN_JWT';

@Injectable()
export class JwtTokenService {
  constructor(
    @Inject(ACCESS_TOKEN_JWT)
    private readonly accessTokenJwt: NestJwtService,
    @Inject(REFRESH_TOKEN_JWT)
    private readonly refreshTokenJwt: NestJwtService,
  ) {}

  signAccessToken(payload: Record<string, unknown>): string {
    return this.accessTokenJwt.sign(payload);
  }

  signRefreshToken(payload: Record<string, unknown>): string {
    return this.refreshTokenJwt.sign(payload);
  }

  verifyAccessToken<T extends Record<string, unknown>>(token: string): T {
    return this.accessTokenJwt.verify<T>(token);
  }

  verifyRefreshToken<T extends Record<string, unknown>>(token: string): T {
    return this.refreshTokenJwt.verify<T>(token);
  }
}
