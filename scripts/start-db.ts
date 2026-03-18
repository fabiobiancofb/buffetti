// oxlint-disable import/no-nodejs-modules, typescript/prefer-nullish-coalescing
import { spawnSync } from 'node:child_process';
import { userInfo } from 'node:os';
import { parse } from 'pg-connection-string';
import { config } from 'slopenv';

const PG_PORT = 5432;

config();

if (!process.env.DATABASE_URI) {
  console.error('❌ Error: DATABASE_URI is not defined.');
  // oxlint-disable-next-line no-magic-numbers
  process.exit(1);
}

const args = ['run', '--rm'];
const uri = parse(process.env.DATABASE_URI);

if (process.stdin.isTTY && process.stdout.isTTY) {
  args.push('-it');
}

args.push('-p', `${uri.port ?? PG_PORT}:${PG_PORT}`);

args.push(
  '-e',
  uri.password
    ? `POSTGRES_PASSWORD=${uri.password}`
    : 'POSTGRES_HOST_AUTH_METHOD=trust',
);

const currentUser = uri.user || userInfo().username;
if (currentUser !== 'postgres') {
  args.push('-e', `POSTGRES_USER=${currentUser}`);
}

args.push('-e', `POSTGRES_DB=${uri.database || 'postgres'}`, 'postgres:17');

spawnSync('docker', args, { stdio: 'inherit', shell: false });
