import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { KAFKA_ENVIRONMENT, KAFKA_SERVICE_NAME } from './constants';

@Module({})
export class KafkaModule {
  static register(consumerGroup?: string) {
    return {
      module: KafkaModule,
      imports: [
        ClientsModule.register([
          {
            name: KAFKA_SERVICE_NAME,
            transport: Transport.KAFKA,
            options: {
              client: {
                clientId: KAFKA_ENVIRONMENT.CLIENT_ID,
                brokers: [KAFKA_ENVIRONMENT.BROKER],
              },
              consumer: {
                groupId: consumerGroup ?? KAFKA_ENVIRONMENT.CONSUMER_GROUP,
              },
            },
          },
        ]),
      ],
      /*  providers: [
        {
          provide: KAFKA_SERVICE_NAME,
          useValue: consumerGroup,
        },
      ],*/
      exports: [ClientsModule],
    };
  }
}
