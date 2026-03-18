import type { Reflector } from '@nestjs/core';
import type { JwtService } from '@nestjs/jwt';

import type { DatabaseService } from '@/database/database.service';

import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  it('should be defined', () => {
    expect(
      new AuthGuard(
        undefined as unknown as JwtService,
        undefined as unknown as DatabaseService,
        undefined as unknown as Reflector,
      ),
    ).toBeDefined();
  });
});
