import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { KAFKA_SERVICE_NAME, KAFKA_TOPICS } from '@app/kafka';
import { ClientKafka } from '@nestjs/microservices';
import { SERVICES } from '@app/common';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    @Inject(KAFKA_SERVICE_NAME) private readonly kafkaService: ClientKafka,
  ) {}

  async onModuleInit() {
    // connect to kafka
    await this.kafkaService.connect();
  }
  getData(): { message: string } {
    return {
      message: `${SERVICES.AUTH_SERVICE} is running`,
    };
  }

  simulateUserRegistration(email: string) {
    // publish to kafka
    this.kafkaService.emit(KAFKA_TOPICS.USER_REGISTERED, {
      email,
      timestamp: new Date().toISOString(),
    });
    return {
      message: 'User registered successfully with email: ' + email + '',
    };
  }
}
