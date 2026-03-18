import { PostgresDialect } from 'kysely';
import { defineConfig } from 'kysely-ctl';
import { Pool } from 'pg';

if (!process.env.DATABASE_URI) {
  console.error('❌ Error: DATABASE_URI is not defined.');
  // oxlint-disable-next-line no-magic-numbers
  process.exit(1);
}

export default defineConfig({
  // @ts-expect-error: Kysely dual-package hazard (CJS/ESM)
  dialect: new PostgresDialect({
    pool: new Pool({
      connectionString: process.env.DATABASE_URI,
    }),
  }),
  migrations: {
    migrationFolder: 'migrations',
  },
  seeds: {
    seedFolder: 'seeds',
  },
});
