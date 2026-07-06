import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { getEnv } from './env.config';

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: () => {
        const env = getEnv();
        return {
          secret: env.JWT_SECRET,
          signOptions: {
            expiresIn:
              env.JWT_EXPIRES_IN as `${number}${'s' | 'm' | 'h' | 'd'}`,
          },
        };
      },
    }),
  ],
  exports: [JwtModule],
})
export class JwtConfigModule {}
