import type { DB } from '@buffetti-workspace/migrations';

import { Injectable, type OnModuleDestroy } from '@nestjs/common';
import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';

// oxlint-disable-next-line typescript/consistent-type-imports
import { ConfigService } from '@/config/config.service';

@Injectable()
export class DatabaseService extends Kysely<DB> implements OnModuleDestroy {
  constructor(configService: ConfigService) {
    const isDevelopment = configService.isDev();

    const dialect = new PostgresDialect({
      pool: new Pool({
        connectionString: configService.get('DATABASE_URI'),
        max: 10,
        ssl: !isDevelopment,
      }),
    });

    super({
      dialect,
      log: isDevelopment ? ['query', 'error'] : [],
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.destroy();
  }
}
