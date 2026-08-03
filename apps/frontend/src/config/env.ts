import { z } from 'zod';

const envSchema = z
  .object({
    VITE_APP_ENVIRONMENT: z.enum(
      ['local', 'development', 'test', 'production'],
      {
        error: () => ({
          message:
            'VITE_APP_ENVIRONMENT deve essere uno tra: local, development, test, production',
        }),
      },
    ),
    VITE_LAST_UPDATE: z
      .string()
      .optional()
      .transform((v) => (v != null && v !== '' ? new Date(v) : new Date())),
    VITE_ENABLE_MSW: z
      .string()
      .optional()
      .transform((v) => v === 'true')
      .default(false),

    //API
    VITE_API_URL: z.url('VITE_API_URL deve essere un URL valido'),
    VITE_API_VERSION: z
      .string()
      .min(1, 'VITE_API_VERSION è richiesto')
      .refine((val) => val.startsWith('v'), {
        message: 'VITE_API_VERSION deve iniziare con v',
      }),
    VITE_WS_URL: z.string().min(1, 'VITE_WS_URL deve essere un URL valido'),

    //SENTRY
    VITE_SENTRY_DSN: z.string().optional(),

    //Enables test mode for the test suite
    TEST: z
      .enum(['true', 'false'])
      .optional()
      .default('false')
      .transform((val) => val === 'true'),
    //Enables development mode for the test suite
    DEV: z.boolean().optional().default(false),
  })
  .superRefine(({ VITE_SENTRY_DSN }, ctx) => {
    if (VITE_SENTRY_DSN === '') {
      ctx.addIssue({
        code: 'custom',
        message: `VITE_SENTRY_DSN è richiesto quando Sentry è abilitato`,
        path: ['VITE_SENTRY_DSN'],
      });
    }
  });

// Validates environment variables
const validateEnvironmentVariables = (): z.infer<typeof envSchema> => {
  try {
    // Validate environment variables
    const validatedEnv = envSchema.parse(import.meta.env);

    if (!validatedEnv.TEST) {
      console.info("✅ Variabili d'ambiente validate");

      // Log the current environment without sensitive data
      console.info(
        `📊 Sentry ${validatedEnv.VITE_SENTRY_DSN ? 'disabilitato' : 'abilitato'}`,
      );
      console.info(
        `🌐 MSW ${validatedEnv.VITE_ENABLE_MSW ? 'abilitato' : 'disabilitato'}`,
      );
    }

    return validatedEnv;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("❌ Errore nella validazione delle variabili d'ambiente:");

      // Group errors by variable
      const errorsByField = error.issues.reduce<Record<string, string[]>>(
        (acc, err) => {
          const field = err.path.join('.');
          if (!acc[field]) {
            acc[field] = [];
          }
          acc[field].push(err.message);
          return acc;
        },
        {},
      );

      // Print errors in a readable format
      Object.entries(errorsByField).forEach(([field, messages]) => {
        console.error(`  • ${field}:`);
        messages.forEach((message) => {
          console.error(`    - ${message}`);
        });
      });

      console.error(
        '\n📋 Assicurati di avere un file .env con tutte le variabili necessarie.',
      );

      // Preserve Zod issue details for debugging and tests.
      throw error;
    }

    throw error;
  }
};

export const env = validateEnvironmentVariables();
