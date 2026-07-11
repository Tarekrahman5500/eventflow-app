import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { PassportModule } from '@nestjs/passport';
import { CONSUMER_GROUPS, KafkaModule } from '@app/kafka';
import { DatabaseModule } from '@app/database';
import { CommonModule } from '@app/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigService, JwtConfigModule } from './env';
import { AuthGuard } from './guards/auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { JwtStrategy } from './strategies';
import { PasswordService } from './password.service';

@Module({
  imports: [
    CommonModule,
    KafkaModule.register(CONSUMER_GROUPS.AUTH_SERVICE),
    DatabaseModule,
    PassportModule,
    JwtConfigModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    ConfigService,
    JwtStrategy,
    PasswordService,
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
