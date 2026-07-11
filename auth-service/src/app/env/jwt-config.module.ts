import { Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import {
  ACCESS_TOKEN_JWT,
  REFRESH_TOKEN_JWT,
  JwtTokenService,
} from '../jwt-token.service';

import { getEnv } from './env.config';

@Module({
  providers: [
    JwtTokenService,
    {
      provide: ACCESS_TOKEN_JWT,
      useFactory: () => {
        const env = getEnv();
        return new JwtService({
          secret: env.ACCESS_TOKEN_SECRET,
          signOptions: {
            expiresIn:
              env.ACCESS_TOKEN_EXPIRES_IN as `${number}${'s' | 'm' | 'h' | 'd'}`,
          },
        });
      },
    },
    {
      provide: REFRESH_TOKEN_JWT,
      useFactory: () => {
        const env = getEnv();
        return new JwtService({
          secret: env.REFRESH_TOKEN_SECRET,
          signOptions: {
            expiresIn:
              env.REFRESH_TOKEN_EXPIRES_IN as `${number}${'s' | 'm' | 'h' | 'd'}`,
          },
        });
      },
    },
  ],
  exports: [JwtTokenService],
})
export class JwtConfigModule {}
