import { Module } from '@nestjs/common';
import { CONSUMER_GROUPS, KafkaModule } from '@app/kafka';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [KafkaModule.register(CONSUMER_GROUPS.AUTH_SERVICE)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
