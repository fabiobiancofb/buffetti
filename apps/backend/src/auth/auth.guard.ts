import type { Me, Permission } from '@buffetti-workspace/types';
import type { Request } from 'express';

import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
// oxlint-disable-next-line typescript/consistent-type-imports
import { Reflector } from '@nestjs/core';
// oxlint-disable-next-line typescript/consistent-type-imports
import { JwtService } from '@nestjs/jwt';

// oxlint-disable-next-line typescript/consistent-type-imports
import { DatabaseService } from '@/database/database.service';

import {
  extractPayload,
  type JwtPayload,
  remap,
  SECOND,
  tokenExpired,
  unauthenticated,
} from './internal';
import { PERMISSIONS } from './permissions.decorator';
import { PUBLIC_METADATA } from './public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly db: DatabaseService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<true> {
    {
      const isPublic = this.reflector.getAllAndOverride<boolean>(
        PUBLIC_METADATA,
        [context.getHandler(), context.getClass()],
      );
      if (isPublic) return true;
    }

    const req: Request = context.switchToHttp().getRequest();

    const payload = await extractPayload(this.jwtService, req);
    if (!payload) throw unauthenticated();
    const user = await this.validateUser(payload);

    {
      const reqPerms = this.reflector.getAllAndMerge<Permission[]>(
        PERMISSIONS,
        [context.getHandler(), context.getClass()],
      );
      // oxlint-disable-next-line no-magic-numbers
      if (reqPerms.length > 0) {
        const perms = new Set(user.permissions);
        for (const perm of reqPerms) {
          if (!perms.has(perm)) throw new ForbiddenException();
        }
      }
    }

    req.user = user;

    return true;
  }

  private async validateUser(payload: JwtPayload): Promise<Me> {
    const iat = new Date((payload as unknown as { iat: number }).iat * SECOND);
    const user = remap(payload);
    const entry = await this.db
      .selectFrom('users')
      .where('users.id', '=', user.id)
      .where('deleted_at', 'is', null)
      .select('updated_at as updatedAt')
      // oxlint-disable-next-line no-magic-numbers
      .limit(1)
      .executeTakeFirst();
    // oxlint-disable-next-line eqeqeq
    if (entry == null) {
      throw unauthenticated();
    }
    const updatedAt =
      // oxlint-disable-next-line eqeqeq
      entry.updatedAt == null
        ? null
        : new Date(Math.trunc(entry.updatedAt.getTime() / SECOND) * SECOND);

    // oxlint-disable-next-line eqeqeq
    if (updatedAt != null && updatedAt.getTime() > iat.getTime()) {
      throw tokenExpired();
    }
    return user;
  }
}
