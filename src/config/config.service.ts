import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

import type { Env } from './config.validation';

@Injectable()
export class ConfigService extends NestConfigService<Env, true> {
  override get<T extends keyof Env>(key: T): Env[T] {
    return super.get(key, { infer: true });
  }

  isDev(): boolean {
    const nodeEnv = this.get('NODE_ENV');
    return nodeEnv === 'development' || nodeEnv === 'test';
  }
}
