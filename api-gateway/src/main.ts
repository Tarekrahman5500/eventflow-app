/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SERVICES, SERVICES_PORT } from '@app/common';

import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT ?? SERVICES_PORT.API_GATEWAY;
  await app.listen(port);
  Logger.log(
    `🚀 ${SERVICES.API_GATEWAY} is running on: http://localhost:${port}/${globalPrefix}`,
  );
}

bootstrap().catch((err) =>
  Logger.error(`Error starting the ${SERVICES.API_GATEWAY}:`, err),
);
