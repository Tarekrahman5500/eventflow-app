import { Injectable } from '@nestjs/common';

import { type Env } from '../schemas/env.schema';

import { getEnv } from './env.config';

@Injectable()
export class ConfigService {
  private readonly env: Env;

  constructor() {
    this.env = getEnv();
  }

  get<T extends keyof Env>(key: T): Env[T] {
    return this.env[key];
  }
}
