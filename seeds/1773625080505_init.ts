import type { Kysely } from 'kysely';

import * as bcrypt from 'bcrypt';

import type { DB } from '@/database/types/db';

const cleanName = (s: string) =>
  s
    .normalize('NFD')
    .toLowerCase()
    .replaceAll(/[^a-z0-9\\._@$!%&*+/^~|-]+/gm, '');

const createNickname = (firstName: string, lastName: string): string =>
  `${cleanName(firstName)}.${cleanName(lastName)}`;

const createIdentity = (first_name: string, last_name: string) => ({
  first_name,
  last_name,
  nickname: createNickname(first_name, last_name),
});

export const seed = async (db: Kysely<DB>): Promise<void> => {
  const salt = await bcrypt.genSalt();
  const hashedPassword = await bcrypt.hash('12345', salt);
  const insertUserQuery = db.insertInto('users').returning('id');
  const superUser = await insertUserQuery
    .values({
      ...createIdentity('Supér', 'TecnoNews'),
      phone_number: '999',
      password: hashedPassword,
      created_at: new Date(),
      updated_at: new Date(),
    })
    .executeTakeFirst();

  await db
    .insertInto('users_permissions')
    .values({
      user_id: superUser!.id,
      permission_key: 'super',
    })
    .execute();
};
