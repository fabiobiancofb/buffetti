import { parse } from 'pg-connection-string';
import isFQDN from 'validator/lib/isFQDN';
import isIP from 'validator/lib/isIP';
import { z } from 'zod';

const DEFAULT_PORT = 3000;

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(['development', 'staging', 'production', 'test'])
      .default('development'),
    PORT: z.coerce.number().default(DEFAULT_PORT),
    DATABASE_URI: z.string().optional(),
    JWT_SECRET: z.string().optional(),
    HOSTNAME: z.string().optional(),
    CORS_ORIGINS: z.string().default(''),
    SENTRY_DSN: z
      .url({
        protocol: /^https$/i,
        hostname: /\.sentry\.io$/i,
        error: 'Invalid Sentry DSN format',
      })
      .optional(),
  })
  .transform(
    ({ JWT_SECRET, HOSTNAME, CORS_ORIGINS, DATABASE_URI, ...data }) => {
      const isDev = data.NODE_ENV === 'development';
      const isTest = data.NODE_ENV === 'test';

      // oxlint-disable-next-line typescript/prefer-nullish-coalescing
      const secret = JWT_SECRET || (isDev || isTest ? 'secretKey' : undefined);

      const dbUri =
        // oxlint-disable-next-line typescript/prefer-nullish-coalescing
        DATABASE_URI ||
        (isTest ? 'postgresql://postgres@localhost:5432/test_db' : undefined);

      const origins = CORS_ORIGINS
        ? // oxlint-disable-next-line no-nested-ternary
          CORS_ORIGINS === '*'
          ? ('*' as const)
          : CORS_ORIGINS.split(',').map((s) => s.trim().toLowerCase())
        : [];

      return {
        ...data,
        DATABASE_URI: dbUri as string,
        // oxlint-disable-next-line typescript/prefer-nullish-coalescing
        HOSTNAME: HOSTNAME || undefined,
        JWT_SECRET: secret as string,
        CORS_ORIGINS: origins,
      };
    },
  )
  .refine(
    ({ HOSTNAME }) =>
      !HOSTNAME ||
      isIP(HOSTNAME) ||
      isFQDN(HOSTNAME, { require_tld: false }) ||
      HOSTNAME === 'localhost',
    {
      message: 'HOSTNAME must be a valid Hostname, IPv4, or IPv6',
      path: ['HOSTNAME'],
    },
  )
  .superRefine(({ DATABASE_URI }, ctx) => {
    if (DATABASE_URI === undefined) {
      ctx.addIssue({
        code: 'custom',
        message: 'Invalid input: expected string, received undefined',
        path: ['DATABASE_URI'],
      });
      return;
    }

    try {
      const parsed = parse(DATABASE_URI);
      if (parsed.host && parsed.database) return;
    } catch {
      // Ignore
    }

    ctx.addIssue({
      code: 'custom',
      message: 'Invalid PostgreSQL connection string',
      path: ['DATABASE_URI'],
    });
  })
  .refine(
    ({ CORS_ORIGINS }) =>
      z
        .literal('*' as const)
        .or(
          z.array(
            z.url({
              normalize: true,
              pattern: /^https?:\/\/[^@:/?#]+(:\d+)?$/i,
            }),
          ),
        )
        .safeParse(CORS_ORIGINS).success,
    {
      message:
        'CORS_ORIGINS must be a comma-separated list of valid URLs or "*"',
      path: ['CORS_ORIGINS'],
    },
  )
  .refine((data) => Boolean(data.JWT_SECRET), {
    message: 'JWT_SECRET is required in non-development environments',
    path: ['JWT_SECRET'],
  });

export type Env = z.infer<typeof envSchema>;

export const validate = (config: Record<string, unknown>): Env => {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    console.error(
      '❌ Invalid environment configuration:\n',
      z.prettifyError(result.error),
    );
    throw new Error('Environment validation failed');
  }

  return result.data;
};
