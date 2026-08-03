import type { LoginType, Me } from '@buffetti-workspace/types';
import type { Request } from 'express';

import { UnauthorizedException } from '@nestjs/common';
import { JwtModule, type JwtService } from '@nestjs/jwt';
import cookieSignature from 'cookie-signature';

import { ConfigModule } from '@/config/config.module';
import { ConfigService } from '@/config/config.service';

export const ACCESS_TOKEN_COOKIE_NAME = 'ACCESS_TOKEN';
export const REFRESH_TOKEN_COOKIE_NAME = 'REFRESH_TOKEN';

export const SECOND = 1000;
// oxlint-disable-next-line no-magic-numbers
const MINUTE = 60 * SECOND;
// oxlint-disable-next-line no-magic-numbers
const HOUR = 60 * MINUTE;
// oxlint-disable-next-line no-magic-numbers
const DAY = 24 * HOUR;
// oxlint-disable-next-line no-magic-numbers
export const REFRESH_TOKEN_TIMEOUT = 30 * DAY;
// oxlint-disable-next-line no-magic-numbers
export const ACCESS_TOKEN_TIMEOUT = 15 * MINUTE;

export type JwtPayload = { sub: string; sid: string } & Me;

export const remap = <T extends JwtPayload>(payload: T): JwtPayload => ({
  sub: payload.sub,
  sid: payload.sid,
  id: payload.id,
  firstName: payload.firstName,
  lastName: payload.lastName,
  nickname: payload.nickname,
  phoneNumber: payload.phoneNumber,
  permissions: payload.permissions,
});

export const unauthenticated = (cause?: unknown) =>
  new UnauthorizedException(
    {
      key: 'unauthenticated',
      description:
        'Valid authentication credentials are required to access this resource.',
    },
    // oxlint-disable-next-line eqeqeq
    cause == null ? undefined : { cause },
  );

export const tokenExpired = (cause?: unknown) =>
  new UnauthorizedException(
    {
      key: 'token_expired',
      description:
        'The access token has expired. Please request a new token using your refresh token.',
    },
    // oxlint-disable-next-line eqeqeq
    cause == null ? undefined : { cause },
  );

export const base64Encode = (input: string): string =>
  Buffer.from(input)
    .toString('base64')
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');

export const base64Decode = (input: string): string => {
  let base64 = input.replaceAll('-', '+').replaceAll('_', '/');

  // oxlint-disable-next-line no-magic-numbers
  while (base64.length % 4) {
    base64 += '=';
  }

  return Buffer.from(base64, 'base64').toString('utf8');
};

export const extractPayload = async (
  jwtService: JwtService,
  req: Request,
  validate = true,
): Promise<JwtPayload | null> => {
  if (req.headers.authorization) {
    // oxlint-disable-next-line no-magic-numbers
    const [kind, content] = req.headers.authorization.split(' ', 2) ?? [];
    if (
      typeof kind === 'string' &&
      typeof content === 'string' &&
      kind.trim().toLowerCase() === 'bearer'
    ) {
      const c = content.trim();
      // oxlint-disable-next-line no-magic-numbers
      if (c.length > 0) {
        try {
          return await jwtService.verifyAsync<JwtPayload>(c, {
            ignoreExpiration: !validate,
          });
        } catch (error) {
          throw unauthenticated(error);
        }
      }
      throw unauthenticated();
    }
  }

  const cookie = req.signedCookies?.[ACCESS_TOKEN_COOKIE_NAME] as unknown;
  // oxlint-disable-next-line eqeqeq
  if (cookie != null) {
    // oxlint-disable-next-line no-magic-numbers
    if (typeof cookie !== 'string' || cookie.length < 2)
      throw unauthenticated();
    try {
      const c = JSON.parse(base64Decode(cookie)) as JwtPayload;
      if (validate) {
        const { exp } = c as unknown as { exp: number };
        if (!exp) throw unauthenticated();
        const now = Math.floor(Date.now() / SECOND);
        if (now > exp) throw tokenExpired();
      }
      return c;
    } catch (error) {
      throw unauthenticated(error);
    }
  }

  return null;
};

const isUUID = (s: unknown): s is string =>
  typeof s === 'string' &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(s);

export const extractRefreshToken = (
  req: Request,
  secret: string,
): { type: LoginType; token: string } | null => {
  if (req.headers.authorization) {
    // oxlint-disable-next-line no-magic-numbers
    const [kind, content] = req.headers.authorization.split(' ', 2) ?? [];
    if (
      typeof kind === 'string' &&
      typeof content === 'string' &&
      kind.trim().toLowerCase() === 'bearer'
    ) {
      const c = cookieSignature.unsign(content.trim(), secret);
      if (isUUID(c)) {
        return { type: 'token', token: c };
      }
      throw unauthenticated();
    }
  }

  const cookie = req.signedCookies?.[REFRESH_TOKEN_COOKIE_NAME] as unknown;
  // oxlint-disable-next-line eqeqeq
  if (cookie != null) {
    // oxlint-disable-next-line no-magic-numbers
    if (typeof cookie !== 'string') throw unauthenticated();
    if (isUUID(cookie)) return { type: 'cookie', token: cookie };
    throw unauthenticated();
  }

  return null;
};

export const jwtModule = () =>
  JwtModule.registerAsync({
    imports: [ConfigModule],
    useFactory: (configService: ConfigService) => ({
      global: true,
      secret: configService.get('JWT_SECRET'),
      signOptions: { expiresIn: '30d' },
    }),
    inject: [ConfigService],
  });
