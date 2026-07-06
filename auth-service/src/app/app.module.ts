import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { CONSUMER_GROUPS, KafkaModule } from '@app/kafka';
import { DatabaseModule } from '@app/database';
import { CommonModule } from '@app/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigService, JwtConfigModule } from './env';
import { JwtStrategy } from './strategies';

@Module({
  imports: [
    CommonModule,
    KafkaModule.register(CONSUMER_GROUPS.AUTH_SERVICE),
    DatabaseModule,
    PassportModule,
    JwtConfigModule,
  ],
  controllers: [AppController],
  providers: [AppService, ConfigService, JwtStrategy],
})
export class AppModule {}
