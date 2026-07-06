/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

process.env.KAFKAJS_NO_PARTITIONER_WARNING = '1';

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SERVICES, SERVICES_PORT } from '@app/common';

import { parseEnv } from './app/env';
import { AppModule } from './app/app.module';

async function bootstrap() {
  parseEnv();

  const app = await NestFactory.create(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT ?? SERVICES_PORT.AUTH_SERVICE;
  await app.listen(port);
  Logger.log(
    `🚀${SERVICES.AUTH_SERVICE} is running on: http://localhost:${port}/${globalPrefix}`,
  );
}

bootstrap().catch((err) =>
  Logger.error(`Error starting the  ${SERVICES.AUTH_SERVICE}:`, err),
);
