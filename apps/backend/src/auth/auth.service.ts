import type { DB } from '@buffetti-workspace/migrations';
import type { LoginRequest, Me, Permission } from '@buffetti-workspace/types';

import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { type SelectQueryBuilder, sql, type Transaction } from 'kysely';
import { v7 as uuidv7 } from 'uuid';

// oxlint-disable-next-line typescript/consistent-type-imports
import { DatabaseService } from '@/database/database.service';

import { REFRESH_TOKEN_TIMEOUT, unauthenticated } from './internal';

interface TempUser {
  id: number;
  first_name: string;
  last_name: string;
  nickname: string;
  phone_number: string | null;
  password: string;
}

@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService) {}

  findOneWithSubPermissions(
    id: number,
    tx?: Transaction<DB>,
  ): Promise<Permission[]> {
    return (
      (tx ?? this.db)
        .withRecursive(
          // Nome della CTE
          'user_permissions_tree',
          (qb) =>
            qb
              // --- Anchor Member ---
              // Parte 1: Permessi diretti dell'utente per il driver specifico o globali
              .selectFrom('users_permissions as up')
              // Seleziona userId e permissionKey
              .select(['up.user_id as id', 'up.permission_key'])
              .where('up.user_id', '=', id)
              // UNION combina i risultati e rimuove i duplicati tra diretti e basati su ruolo INIZIALI
              .union((eb) =>
                eb
                  // Parte 2: Permessi dai ruoli dell'utente per il driver specifico
                  .selectFrom('users_roles as ur')
                  .innerJoin('roles as r', 'r.id', 'ur.role_id')
                  .innerJoin('roles_permissions as rp', 'rp.role_id', 'r.id')
                  // Seleziona userId e permissionKey
                  .select(['ur.user_id as id', 'rp.permission_key'])
                  .where('ur.user_id', '=', id),
              )
              // --- Recursive Member ---
              // Trova i permessi padre per TUTTI i permessi trovati nell'anchor (sia diretti che da ruoli)
              .unionAll(
                // UNION ALL è corretto qui perché la deduplicazione finale avviene nell'aggregazione
                (eb) =>
                  eb
                    .selectFrom('permissions as p')
                    .innerJoin(
                      // Join con la CTE stessa
                      'user_permissions_tree as upt',
                      // Basato sulla gerarchia dei permessi
                      'p.parent_permission_key',
                      'upt.permission_key',
                    )
                    // Passa l'id utente e seleziona la chiave del permesso padre
                    .select(['upt.id', 'p.key as permission_key']),
              ),
        )
        // --- Final Select ---
        // Seleziona dalla CTE completa (che include diretti, da ruoli e ricorsivi)
        .selectFrom('user_permissions_tree')
        .select([
          // L'ID dell'utente
          'id',
          // Aggrega TUTTI i permissionKey trovati in un array, assicurando l'unicità
          (eb) =>
            eb.fn
              .agg<Permission[]>('array_agg', [
                sql`distinct ${eb.ref('permission_key')}`,
              ])
              .as('permissions'),
          // Alternativa (PostgreSQL >= 9.0):
          // (eb) => eb.fn.agg<string[]>('array_agg', ['distinct permissionKey']).as('permissions'),
        ])
        // Raggruppa per utente
        .groupBy('id')
        .executeTakeFirst()
        // oxlint-disable-next-line promise/prefer-await-to-then
        .then((p) => p?.permissions ?? [])
    );
  }

  protected baseQuery(
    tx?: Transaction<DB>,
  ): SelectQueryBuilder<DB, 'users', TempUser> {
    return (tx ?? this.db)
      .selectFrom('users')
      .select([
        'users.id',
        'users.first_name',
        'users.last_name',
        'users.nickname',
        'users.phone_number',
        'users.password',
      ])
      .where('users.deleted_at', 'is', null);
  }

  protected async createMe(
    user?: TempUser | null,
    validate?: (
      _user: TempUser,
      _tx: Transaction<DB>,
    ) => PromiseLike<void> | void | null,
    tx?: Transaction<DB>,
  ): Promise<Me> {
    if (!user) {
      throw unauthenticated();
    }

    if (!tx) {
      return this.db
        .transaction()
        .execute((tx) => this.createMe(user, validate, tx));
    }

    if (validate) {
      await validate(user, tx);
    }

    const permissions = await this.findOneWithSubPermissions(user.id, tx);

    return {
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      nickname: user.nickname,
      phoneNumber: user.phone_number,
      permissions,
    } satisfies Me;
  }

  async createMeWithRefresh(
    user?: TempUser | null,
    validate?: (
      _user: TempUser,
      _tx: Transaction<DB>,
    ) => PromiseLike<void> | void | null,
    tx?: Transaction<DB>,
  ): Promise<{ me: Me; refreshToken: string }> {
    if (!tx) {
      return this.db
        .transaction()
        .execute((tx) => this.createMeWithRefresh(user, validate, tx));
    }

    // oxlint-disable-next-line init-declarations
    let refreshToken: string;

    const me = await this.createMe(user, async (user, tx) => {
      validate?.(user, tx);
      refreshToken = uuidv7();
      await tx
        .insertInto('refresh_tokens')
        .values({
          id: refreshToken,
          expires_at: new Date(Date.now() + REFRESH_TOKEN_TIMEOUT),
          user_id: user.id,
        })
        .returning('id')
        .executeTakeFirstOrThrow();
    });

    return { me, refreshToken: refreshToken! };
  }

  async reload(
    uuid: string,
    tx?: Transaction<DB>,
  ): Promise<{ me: Me; refreshToken: string }> {
    if (!tx) {
      return this.db.transaction().execute((tx) => this.reload(uuid, tx));
    }

    return this.createMeWithRefresh(
      await this.baseQuery(tx)
        .innerJoin('refresh_tokens', 'refresh_tokens.user_id', 'users.id')
        .where('refresh_tokens.id', '=', uuid)
        .where('refresh_tokens.expires_at', '>=', sql<Date>`now()`)
        .executeTakeFirst(),
      async (_, tx) => {
        await tx.deleteFrom('refresh_tokens').where('id', '=', uuid).execute();
      },
      tx,
    );
  }

  async login(
    loginDto: LoginRequest,
    tx?: Transaction<DB>,
  ): Promise<{ me: Me; refreshToken: string }> {
    if (!tx) {
      return this.db.transaction().execute((tx) => this.login(loginDto, tx));
    }

    return this.createMeWithRefresh(
      await this.baseQuery(tx)
        .where('users.nickname', '=', loginDto.nickname)
        .executeTakeFirst(),
      async (user) => {
        if (!(await bcrypt.compare(loginDto.password, user.password))) {
          throw unauthenticated();
        }
      },
      tx,
    );
  }

  async cleanup(tx?: Transaction<DB>): Promise<void> {
    await (tx ?? this.db)
      .deleteFrom('refresh_tokens')
      .where('expires_at', '<', sql<Date>`now()`)
      .execute();
  }

  async revokeRefreshToken(uuid: string, tx?: Transaction<DB>): Promise<void> {
    await (tx ?? this.db)
      .deleteFrom('refresh_tokens')
      .where('id', '=', uuid)
      .execute();
  }
}
