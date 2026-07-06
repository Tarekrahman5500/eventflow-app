import { Injectable } from '@nestjs/common';

import { type Env } from './env.schema';
import { getEnv } from './env.config';

@Injectable()
export class ConfigService {
  private readonly env: Env;

  constructor() {
    this.env = getEnv();
  }

  get(): Env {
    return this.env;
  }
}
