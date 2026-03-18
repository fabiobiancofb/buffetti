import { sql, type Kysely } from 'kysely';

import type { DB } from '@/database/types/db';

const PERMISSION_SUB_CATEGORY = ['read', 'create', 'update', 'delete'];

const PERMISSION_CATEGORY = ['users'];

const PERMISSIONS: {
  key: string;
  global?: boolean;
  parent_permission_key?: string;
  order?: number;
}[] = [{ key: 'super', global: true }];
for (const key of PERMISSION_CATEGORY) {
  PERMISSIONS.push({ key, parent_permission_key: 'super' });
  PERMISSION_SUB_CATEGORY.forEach((subKey, index) => {
    PERMISSIONS.push({
      key: `${key}.${subKey}`,
      parent_permission_key: key,
      // oxlint-disable-next-line no-magic-numbers
      order: Number(index + 1),
    });
  });
}

export const up = async (db: Kysely<DB>): Promise<void> => {
  await sql`CREATE EXTENSION IF NOT EXISTS "citext";`.execute(db);

  await db.schema
    .createTable('users')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('first_name', 'text', (col) => col.notNull())
    .addColumn('last_name', 'text', (col) => col.notNull())
    .addColumn('nickname', sql`citext`, (col) => col.notNull().unique())
    .addColumn('phone_number', 'text')
    .addColumn('password', 'text', (col) => col.notNull())
    .addColumn('deleted_at', 'timestamptz')
    .addColumn('updated_at', 'timestamptz')
    .addColumn('created_at', 'timestamptz', (col) =>
      col.notNull().defaultTo(sql`now()`),
    )
    .execute();

  await db.schema
    .createTable('refresh_tokens')
    .addColumn('id', 'uuid', (col) => col.primaryKey())
    .addColumn('expires_at', 'timestamptz', (col) => col.notNull())
    .addColumn('user_id', 'integer', (col) => col.notNull())
    .addForeignKeyConstraint(
      'refresh_tokens_user_id_fkey',
      ['user_id'],
      'users',
      ['id'],
    )
    .execute();

  await db.schema
    .createTable('permissions')
    .addColumn('key', 'text', (col) => col.primaryKey())
    .addColumn('parent_permission_key', 'text', (col) =>
      col.references('permissions.key').onDelete('cascade'),
    )
    .addColumn('global', 'boolean', (col) => col.notNull().defaultTo(false))
    // oxlint-disable-next-line no-magic-numbers
    .addColumn('order', 'integer', (col) => col.notNull().defaultTo(0))
    .execute();

  await db.schema
    .createTable('users_permissions')
    .addColumn('user_id', 'integer', (col) =>
      col.references('users.id').onDelete('cascade'),
    )
    .addColumn('permission_key', 'varchar', (col) =>
      col.references('permissions.key').onDelete('cascade'),
    )
    .addPrimaryKeyConstraint('users_permissions_pkey', [
      'user_id',
      'permission_key',
    ])
    .execute();

  await db.schema
    .createTable('roles')
    .addColumn('id', 'serial', (col) => col.primaryKey())
    .addColumn('slug', 'text', (col) => col.notNull())
    .addColumn('description', 'text', (col) => col.notNull())
    .addColumn('deleted_at', 'timestamptz')
    .addUniqueConstraint('roles_unique', ['slug', 'deleted_at'], (col) =>
      col.nullsNotDistinct(),
    )
    .execute();

  await db.schema
    .createTable('roles_permissions')
    .addColumn('role_id', 'integer', (col) =>
      col.references('roles.id').onDelete('cascade'),
    )
    .addColumn('permission_key', 'varchar', (col) =>
      col.references('permissions.key').onDelete('cascade'),
    )
    .addPrimaryKeyConstraint('roles_permissions_pkey', [
      'role_id',
      'permission_key',
    ])
    .execute();

  await db.schema
    .createTable('users_roles')
    .addColumn('role_id', 'integer', (col) =>
      col.references('roles.id').onDelete('cascade'),
    )
    .addColumn('user_id', 'integer', (col) =>
      col.references('users.id').onDelete('cascade'),
    )
    .addPrimaryKeyConstraint('user_role_pkey', ['role_id', 'user_id'])
    .execute();

  // DML

  await db.insertInto('permissions').values(PERMISSIONS).execute();
};

export const down = async (db: Kysely<DB>): Promise<void> => {
  await db.schema.dropTable('users_roles').ifExists().execute();
  await db.schema.dropTable('roles_permissions').ifExists().execute();
  await db.schema.dropTable('roles').ifExists().execute();
  await db.schema.dropTable('users_permissions').ifExists().execute();
  await db.schema.dropTable('permissions').ifExists().execute();
  await db.schema.dropTable('refresh_tokens').ifExists().execute();
  await db.schema.dropTable('users').ifExists().execute();
};
